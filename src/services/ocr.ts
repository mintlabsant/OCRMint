import { createWorker, PSM } from "tesseract.js";
import {
  preprocessImageVariants,
} from "@/services/imagePreprocess";
import type { ImageAnalysis } from "@/services/imageAnalysis";
import type { OcrResult } from "@/types/ocr";

type OcrCandidate = {
  name: string;
  text: string;
  confidence: number;
  psm: PSM;
};

function formatStatus(status: string): string {
  if (!status) {
    return "Processing…";
  }

  return (
    status.charAt(0).toUpperCase() +
    status.slice(1) +
    "…"
  );
}

function normalizeWhitespace(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) =>
      line
        .replace(/[ \t]+/g, " ")
        .trimEnd()
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function cleanOcrText(text: string): string {
  let result = normalizeWhitespace(text);

  result = result
    .split("\n")
    .filter((line) => {
      const trimmed = line.trim();

      if (!trimmed) {
        return true;
      }

      const meaningful = trimmed.match(
        /[A-Za-z0-9\u00C0-\u024F\u0900-\u097F]/g
      );

      if (!meaningful) {
        return false;
      }

      return true;
    })
    .join("\n");

  return normalizeWhitespace(result);
}

function countMeaningfulCharacters(text: string): number {
  return (
    text.match(
      /[A-Za-z0-9\u00C0-\u024F\u0900-\u097F]/g
    )?.length ?? 0
  );
}

function countWords(text: string): number {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .length;
}

function scoreCandidate(
  candidate: OcrCandidate
): number {
  const cleaned = cleanOcrText(candidate.text);

  if (!cleaned) {
    return -Infinity;
  }

  const meaningful =
    countMeaningfulCharacters(cleaned);

  const words = countWords(cleaned);

  let score =
    candidate.confidence * 0.65;

  score +=
    Math.min(meaningful / 120, 1) * 25;

  score +=
    Math.min(words / 25, 1) * 10;

  const punctuationOnlyRatio =
    cleaned.length > 0
      ? (
          cleaned.match(
            /[^A-Za-z0-9\u00C0-\u024F\u0900-\u097F\s.,!?'"():;%-]/g
          )?.length ?? 0
        ) / cleaned.length
      : 0;

  score -=
    punctuationOnlyRatio * 25;

  return score;
}

function choosePageSegmentationModes(
  analysis: ImageAnalysis
): PSM[] {
  const modes: PSM[] = [];

  const {
    detectedTextLineCount,
    textCoverageRatio,
  } = analysis;

  /*
   * Dense multi-line documents.
   */
  if (
    detectedTextLineCount >= 3 &&
    textCoverageRatio >= 0.12
  ) {
    modes.push(PSM.AUTO);
    modes.push(PSM.SINGLE_BLOCK);
  }

  /*
   * Screenshots, labels and scattered text.
   */
  if (
    textCoverageRatio < 0.12 ||
    detectedTextLineCount <= 2
  ) {
    modes.push(PSM.SPARSE_TEXT);
    modes.push(PSM.SINGLE_BLOCK);
  }

  /*
   * Always keep automatic segmentation as
   * a fallback.
   */
  if (!modes.includes(PSM.AUTO)) {
    modes.push(PSM.AUTO);
  }

  return [
    ...new Set(modes),
  ].slice(0, 3);
}

function shouldRunMultipleCandidates(
  analysis: ImageAnalysis
): boolean {
  return (
    !analysis.isHighContrast ||
    analysis.noiseLevel > 0.25 ||
    analysis.averageBrightness < 100 ||
    analysis.averageBrightness > 205 ||
    analysis.detectedTextLineCount <= 2 ||
    analysis.textCoverageRatio < 0.12
  );
}

type TesseractWorker = Awaited<
  ReturnType<typeof createWorker>
>;

async function recognizeCandidate(
  worker: TesseractWorker,
  blob: Blob,
  psm: PSM,
  name: string,
  onProgress?: (
    percent: number,
    message?: string
  ) => void
): Promise<OcrCandidate> {
  await worker.setParameters({
    tessedit_pageseg_mode: psm,
  });

  const { data } =
    await worker.recognize(blob);

  onProgress?.(
    100,
    `OCR completed (${name})`
  );

  return {
    name,
    text: data.text,
    confidence:
      typeof data.confidence === "number"
        ? data.confidence
        : 0,
    psm,
  };
}

/**
 * Runs OCR entirely in the browser.
 *
 * Multiple image representations and page segmentation
 * modes can be compared for difficult images.
 */
export async function recognizeText(
  image: File,
  onProgress?: (
    percent: number,
    message?: string
  ) => void
): Promise<OcrResult> {
  const {
    variants,
    analysis,
  } = await preprocessImageVariants(image);

  if (variants.length === 0) {
    throw new Error(
      "Unable to prepare the image for OCR."
    );
  }

  const worker = await createWorker(
    "eng",
    1,
    {
      logger: (message) => {
        if (
          typeof message.progress ===
          "number"
        ) {
          onProgress?.(
            Math.round(
              message.progress * 100
            ),
            formatStatus(
              message.status
            )
          );
        }
      },
    }
  );

  try {
    const psmModes =
      choosePageSegmentationModes(
        analysis
      );

    /*
     * Easy images usually need only one OCR pass.
     * Difficult images benefit from comparing
     * multiple representations.
     */
    const useMultiple =
      shouldRunMultipleCandidates(
        analysis
      );

    const candidateVariants =
      useMultiple
        ? variants
        : variants.slice(0, 1);

    const candidates: OcrCandidate[] =
      [];

    const totalRuns =
      candidateVariants.length *
      psmModes.length;

    let completedRuns = 0;

    for (const variant of candidateVariants) {
      for (const psm of psmModes) {
        completedRuns++;

        onProgress?.(
          Math.round(
            ((completedRuns - 1) /
              totalRuns) *
              100
          ),
          `Reading text (${variant.name})…`
        );

        const candidate =
          await recognizeCandidate(
            worker,
            variant.blob,
            psm,
            `${variant.name}, PSM ${psm}`,
            onProgress
          );

        candidates.push(candidate);

        /*
         * Stop early if Tesseract has already
         * produced a very strong result.
         */
        const currentScore =
          scoreCandidate(
            candidate
          );

        if (
          currentScore >= 90 &&
          candidate.confidence >= 90
        ) {
          break;
        }
      }
    }

    if (candidates.length === 0) {
      throw new Error(
        "OCR did not produce a result."
      );
    }

    /*
     * Select the strongest candidate using
     * confidence plus text-quality heuristics.
     */
    const best =
      [...candidates].sort(
        (a, b) =>
          scoreCandidate(b) -
          scoreCandidate(a)
      )[0];

    const cleanedText =
      cleanOcrText(best.text);

    if (!cleanedText) {
      throw new Error(
        "No readable text was detected in the image."
      );
    }

    onProgress?.(
      100,
      "OCR complete"
    );

    return {
      text: cleanedText,
      confidence: best.confidence,
    };
  } finally {
    await worker.terminate();
  }
}