export interface ToolPage {
  id: string;
  slug: string;

  seo: {
    title: string;
    description: string;
    keywords: string[];
    canonical?: string;
  image?: string;
  robots?: string;
  };

  hero: {
    title: string;
    description: string;
  };

  features: {
    heading: string;
    description: string;

    items: {
      title: string;
      description: string;
    }[];
  };

  useCases: string[];

  howItWorks: {
    heading: string;

    steps: {
      title: string;
      description: string;
    }[];
  };

  relatedTools: string[];

  cta: {
    heading: string;
    description: string;
    buttonText: string;
  };

  faq: {
    question: string;
    answer: string;
  }[];
}

export const tools: ToolPage[] = [
  {
    id: "image-to-text",

    slug: "/image-to-text",

    seo: {
      title: "Free Image to Text Converter | OCRMint",

      description:
        "Extract editable text from images instantly using OCRMint. Free, fast and private.",

      keywords: [
        "image to text",
        "ocr online",
        "image ocr",
        "photo to text",
      ],
    },

    hero: {
      title: "Convert Images to Text Instantly",

      description:
        "Upload any image and extract editable text directly in your browser. No uploads. No sign up.",
    },

    features: {
      heading: "Why OCRMint?",

      description:
        "Fast OCR, private processing and excellent text recognition.",

      items: [
        {
          title: "100% Free",
          description:
            "Extract text without subscriptions or hidden charges.",
        },
        {
          title: "Private",
          description:
            "Your images stay on your device whenever possible.",
        },
        {
          title: "Fast OCR",
          description:
            "Recognizes printed text in seconds.",
        },
        {
          title: "Works Everywhere",
          description:
            "Supports PNG, JPG, JPEG and WEBP images.",
        },
      ],
    },

    useCases: [
      "Students",
      "Teachers",
      "Researchers",
      "Business Professionals",
      "Writers",
      "Journalists",
    ],

    howItWorks: {
      heading: "How It Works",

      steps: [
        {
          title: "Upload Your Image",
          description:
            "Choose a PNG, JPG, JPEG or WEBP image from your device.",
        },
        {
          title: "OCRMint Extracts Text",
          description:
            "Our OCR engine detects and extracts the text in seconds.",
        },
        {
          title: "Copy or Download",
          description:
            "Copy the extracted text or continue editing it instantly.",
        },
      ],
    },

    relatedTools: [
      "/jpg-to-text",
      "/png-to-text",
      "/jpeg-to-text",
      "/photo-to-text",
    ],

    cta: {
      heading: "Ready to extract text?",

      description:
        "Upload your image and convert it into editable text instantly.",

      buttonText: "Upload Image",
    },

    faq: [
      {
        question: "Is OCRMint free?",

        answer:
          "Yes. OCRMint is completely free to use.",
      },
      {
        question: "Do you upload my images?",

        answer:
          "No. OCRMint processes images locally whenever possible.",
      },
    ],
  },
];