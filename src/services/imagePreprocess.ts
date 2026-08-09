import {
  analyzeLoadedImage,
  HIGH_CONTRAST_STDDEV_THRESHOLD,
} from "./imageAnalysis";
import type { ImageAnalysis } from "./imageAnalysis";
import {
  canvasToBlob,
  clamp,
  destroyCanvas,
  drawImageToCanvas,
  loadImage,
} from "./imageCanvas";

const TARGET_TEXT_LINE_HEIGHT_PX = 34;
const MIN_TEXT_LINE_HEIGHT_TO_UPSCALE_PX = 22;
const MAX_UPSCALE_FACTOR = 2.5;

const BRIGHTNESS_REFERENCE = 128;
const MAX_BRIGHTNESS_BOOST = 55;

const HIGH_CONTRAST_BOOST = 8;
const LOW_CONTRAST_MAX_BOOST = 55;

const BLUR_RADIUS_PX = 2;
const MAX_DENOISE_STRENGTH = 0.45;
const MAX_SHARPEN_AMOUNT = 0.45;

const THRESHOLD_RADIUS_RATIO = 0.02;
const THRESHOLD_MIN_RADIUS = 10;
const THRESHOLD_MAX_RADIUS = 35;
const THRESHOLD_BIAS = 8;

const preprocessCache = new WeakMap<
  Blob,
  Promise<PreprocessVariants>
>();

export interface PreprocessVariant {
  name: "original" | "enhanced" | "threshold";
  blob: Blob;
}

export interface PreprocessVariants {
  variants: PreprocessVariant[];
  analysis: ImageAnalysis;
}

export interface PreprocessResult {
  blob: Blob;
  analysis: ImageAnalysis;
}

function computeTargetDimensions(
  analysis: ImageAnalysis
): { width: number; height: number } {
  const {
    width,
    height,
    estimatedTextLineHeight,
  } = analysis;

  if (
    estimatedTextLineHeight <= 0 ||
    estimatedTextLineHeight >= MIN_TEXT_LINE_HEIGHT_TO_UPSCALE_PX
  ) {
    return { width, height };
  }

  const factor = clamp(
    TARGET_TEXT_LINE_HEIGHT_PX / estimatedTextLineHeight,
    1,
    MAX_UPSCALE_FACTOR
  );

  return {
    width: Math.round(width * factor),
    height: Math.round(height * factor),
  };
}

function computeAdaptiveBrightnessBoost(
  averageBrightness: number
): number {
  if (averageBrightness >= BRIGHTNESS_REFERENCE) {
    return 0;
  }

  const deficit =
    BRIGHTNESS_REFERENCE - averageBrightness;

  return clamp(
    deficit * 0.45,
    0,
    MAX_BRIGHTNESS_BOOST
  );
}

function computeAdaptiveContrastAmount(
  analysis: ImageAnalysis
): number {
  if (analysis.isHighContrast) {
    return HIGH_CONTRAST_BOOST;
  }

  const deficit =
    HIGH_CONTRAST_STDDEV_THRESHOLD -
    analysis.averageContrast;

  return clamp(
    HIGH_CONTRAST_BOOST + deficit * 1.05,
    HIGH_CONTRAST_BOOST,
    LOW_CONTRAST_MAX_BOOST
  );
}

function toGrayscaleValue(
  r: number,
  g: number,
  b: number
): number {
  return (
    0.299 * r +
    0.587 * g +
    0.114 * b
  );
}

function computeContrastFactor(
  amount: number
): number {
  return (
    (259 * (amount + 255)) /
    (255 * (259 - amount))
  );
}

function applyToneAdjustments(
  imageData: ImageData,
  brightnessBoost: number,
  contrastAmount: number
): void {
  const data = imageData.data;
  const contrastFactor =
    computeContrastFactor(contrastAmount);

  for (let i = 0; i < data.length; i += 4) {
    let value = toGrayscaleValue(
      data[i],
      data[i + 1],
      data[i + 2]
    );

    value += brightnessBoost;

    value =
      contrastFactor * (value - 128) + 128;

    value = clamp(value, 0, 255);

    data[i] = value;
    data[i + 1] = value;
    data[i + 2] = value;
  }
}

function buildIntegralImage(
  imageData: ImageData
): Float64Array {
  const {
    width,
    height,
    data,
  } = imageData;

  const integral = new Float64Array(
    (width + 1) * (height + 1)
  );

  const stride = width + 1;

  for (let y = 0; y < height; y++) {
    let rowSum = 0;

    for (let x = 0; x < width; x++) {
      rowSum +=
        data[(y * width + x) * 4];

      integral[
        (y + 1) * stride + (x + 1)
      ] =
        integral[
          y * stride + (x + 1)
        ] + rowSum;
    }
  }

  return integral;
}

function queryLocalMean(
  integral: Float64Array,
  width: number,
  height: number,
  x: number,
  y: number,
  radius: number
): number {
  const x0 = Math.max(0, x - radius);
  const y0 = Math.max(0, y - radius);
  const x1 = Math.min(width - 1, x + radius);
  const y1 = Math.min(height - 1, y + radius);

  const stride = width + 1;

  const sum =
    integral[
      (y1 + 1) * stride + (x1 + 1)
    ] -
    integral[
      y0 * stride + (x1 + 1)
    ] -
    integral[
      (y1 + 1) * stride + x0
    ] +
    integral[
      y0 * stride + x0
    ];

  const area =
    (x1 - x0 + 1) *
    (y1 - y0 + 1);

  return sum / area;
}

function applyAdaptiveDenoiseAndSharpen(
  imageData: ImageData,
  noiseLevel: number
): void {
  const {
    width,
    height,
    data,
  } = imageData;

  /*
   * The old implementation allowed the noise estimate
   * to dominate the sharpening decision. That can be
   * dangerous for dense text because text itself produces
   * lots of adjacent-pixel differences.
   *
   * Keep the correction deliberately conservative.
   */
  const denoiseStrength = clamp(
    noiseLevel * MAX_DENOISE_STRENGTH,
    0,
    MAX_DENOISE_STRENGTH
  );

  const sharpenAmount = clamp(
    (1 - noiseLevel) * MAX_SHARPEN_AMOUNT,
    0,
    MAX_SHARPEN_AMOUNT
  );

  const netFactor =
    sharpenAmount - denoiseStrength;

  if (Math.abs(netFactor) < 0.01) {
    return;
  }

  const integral =
    buildIntegralImage(imageData);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i =
        (y * width + x) * 4;

      const original = data[i];

      const blurred =
        queryLocalMean(
          integral,
          width,
          height,
          x,
          y,
          BLUR_RADIUS_PX
        );

      const value = clamp(
        original +
          netFactor *
            (original - blurred),
        0,
        255
      );

      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
    }
  }
}

function applyAdaptiveThreshold(
  imageData: ImageData
): void {
  const {
    width,
    height,
    data,
  } = imageData;

  const radius = clamp(
    Math.round(
      Math.min(width, height) *
        THRESHOLD_RADIUS_RATIO
    ),
    THRESHOLD_MIN_RADIUS,
    THRESHOLD_MAX_RADIUS
  );

  const integral =
    buildIntegralImage(imageData);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i =
        (y * width + x) * 4;

      const localMean =
        queryLocalMean(
          integral,
          width,
          height,
          x,
          y,
          radius
        );

      /*
       * A slightly conservative threshold keeps
       * thin strokes from disappearing.
       */
      const value =
        data[i] >
        localMean - THRESHOLD_BIAS
          ? 255
          : 0;

      data[i] = value;
      data[i + 1] = value;
      data[i + 2] = value;
    }
  }
}

function shouldCreateThresholdVariant(
  analysis: ImageAnalysis
): boolean {
  /*
   * Thresholding is now a fallback candidate rather
   * than the default representation.
   *
   * It is most useful when lighting is uneven,
   * contrast is poor, or the image is visibly noisy.
   */
  return (
    analysis.averageContrast < 45 ||
    analysis.averageBrightness < 85 ||
    analysis.averageBrightness > 205 ||
    analysis.noiseLevel > 0.45
  );
}

function shouldCreateEnhancedVariant(
  analysis: ImageAnalysis
): boolean {
  return (
    !analysis.isHighContrast ||
    analysis.averageBrightness < 105 ||
    analysis.averageBrightness > 190 ||
    analysis.noiseLevel > 0.2 ||
    analysis.estimatedTextLineHeight <
      MIN_TEXT_LINE_HEIGHT_TO_UPSCALE_PX
  );
}

async function createEnhancedVariant(
  image: HTMLImageElement,
  analysis: ImageAnalysis
): Promise<Blob> {
  const {
    width,
    height,
  } = computeTargetDimensions(analysis);

  const {
    canvas,
    ctx,
  } = drawImageToCanvas(
    image,
    width,
    height,
    {
      fillWhite: analysis.hasTransparency,
    }
  );

  try {
    const imageData =
      ctx.getImageData(
        0,
        0,
        width,
        height
      );

    applyToneAdjustments(
      imageData,
      computeAdaptiveBrightnessBoost(
        analysis.averageBrightness
      ),
      computeAdaptiveContrastAmount(
        analysis
      )
    );

    applyAdaptiveDenoiseAndSharpen(
      imageData,
      analysis.noiseLevel
    );

    ctx.putImageData(
      imageData,
      0,
      0
    );

    return await canvasToBlob(
      canvas,
      "image/png"
    );
  } finally {
    destroyCanvas(canvas);
  }
}

async function createThresholdVariant(
  image: HTMLImageElement,
  analysis: ImageAnalysis
): Promise<Blob> {
  const {
    width,
    height,
  } = computeTargetDimensions(analysis);

  const {
    canvas,
    ctx,
  } = drawImageToCanvas(
    image,
    width,
    height,
    {
      fillWhite: true,
    }
  );

  try {
    const imageData =
      ctx.getImageData(
        0,
        0,
        width,
        height
      );

    applyToneAdjustments(
      imageData,
      computeAdaptiveBrightnessBoost(
        analysis.averageBrightness
      ),
      computeAdaptiveContrastAmount(
        analysis
      )
    );

    applyAdaptiveDenoiseAndSharpen(
      imageData,
      analysis.noiseLevel
    );

    applyAdaptiveThreshold(
      imageData
    );

    ctx.putImageData(
      imageData,
      0,
      0
    );

    return await canvasToBlob(
      canvas,
      "image/png"
    );
  } finally {
    destroyCanvas(canvas);
  }
}

async function runPreprocessVariants(
  source: Blob
): Promise<PreprocessVariants> {
  const image =
    await loadImage(source);

  const analysis =
    analyzeLoadedImage(image);

  const variants: PreprocessVariant[] = [
    {
      name: "original",
      blob: source,
    },
  ];

  if (shouldCreateEnhancedVariant(analysis)) {
    const blob =
      await createEnhancedVariant(
        image,
        analysis
      );

    variants.push({
      name: "enhanced",
      blob,
    });
  }

  if (shouldCreateThresholdVariant(analysis)) {
    const blob =
      await createThresholdVariant(
        image,
        analysis
      );

    variants.push({
      name: "threshold",
      blob,
    });
  }

  return {
    variants,
    analysis,
  };
}

export function preprocessImageVariants(
  source: File | Blob
): Promise<PreprocessVariants> {
  const cached =
    preprocessCache.get(source);

  if (cached) {
    return cached;
  }

  const result =
    runPreprocessVariants(source);

  preprocessCache.set(
    source,
    result
  );

  return result;
}

/*
 * Backwards-compatible helper.
 *
 * Existing callers that expect a single processed
 * Blob continue to work. The first non-original
 * candidate is returned when one exists; otherwise
 * the original source is returned.
 */
export async function preprocessImage(
  source: File | Blob
): Promise<PreprocessResult> {
  const result =
    await preprocessImageVariants(source);

  const processed =
    result.variants.find(
      (variant) =>
        variant.name === "enhanced"
    ) ??
    result.variants.find(
      (variant) =>
        variant.name === "threshold"
    ) ??
    result.variants[0];

  return {
    blob: processed.blob,
    analysis: result.analysis,
  };
}