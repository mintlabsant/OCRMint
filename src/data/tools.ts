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
      canonical: "/image-to-text",
      robots: "index,follow",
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
      "/screenshot-to-text",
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

  {
    id: "jpg-to-text",
    slug: "/jpg-to-text",

    seo: {
      title: "JPG to Text Converter Online | Free OCR | OCRMint",
      description:
        "Convert JPG images to editable text online with OCRMint. Extract text from JPG files quickly and privately.",
      keywords: [
        "jpg to text",
        "jpg to text converter",
        "convert jpg to text",
        "jpg ocr",
        "extract text from jpg",
      ],
      canonical: "/jpg-to-text",
      robots: "index,follow",
    },

    hero: {
      title: "Convert JPG to Text Online",
      description:
        "Extract editable text from JPG images quickly with OCRMint. Process your image directly in your browser without creating an account.",
    },

    features: {
      heading: "A Simple JPG to Text Converter",
      description:
        "OCRMint helps you turn text inside JPG images into editable text without unnecessary steps.",

      items: [
        {
          title: "Free to Use",
          description:
            "Convert JPG images to text without a subscription or sign-up.",
        },
        {
          title: "Private Processing",
          description:
            "Your image can be processed directly in your browser whenever possible.",
        },
        {
          title: "Quick Text Extraction",
          description:
            "Extract readable printed text from JPG images in seconds.",
        },
        {
          title: "Easy to Copy",
          description:
            "Take the extracted text and copy it into your notes, documents or other applications.",
        },
      ],
    },

    useCases: [
      "Scanned Documents",
      "Classroom Notes",
      "Printed Pages",
      "Receipts",
      "Forms",
      "Screenshots",
    ],

    howItWorks: {
      heading: "How JPG to Text Conversion Works",

      steps: [
        {
          title: "Choose a JPG Image",
          description:
            "Select the JPG image containing the text you want to extract.",
        },
        {
          title: "OCRMint Reads the Image",
          description:
            "OCRMint analyses the image and identifies readable text.",
        },
        {
          title: "Copy Your Text",
          description:
            "Review the extracted text and copy it wherever you need it.",
        },
      ],
    },

    relatedTools: [
      "/image-to-text",
      "/png-to-text",
      "/jpeg-to-text",
      "/screenshot-to-text",
    ],

    cta: {
      heading: "Convert Your JPG to Text",
      description:
        "Extract text from your JPG image and make it editable.",
      buttonText: "Convert JPG",
    },

    faq: [
      {
        question: "Can I convert a JPG image to text for free?",
        answer:
          "Yes. OCRMint provides a free JPG to text conversion tool.",
      },
      {
        question: "Do I need to create an account?",
        answer:
          "No. OCRMint is designed to let you use the tool without signing up.",
      },
      {
        question: "What can I do with the extracted text?",
        answer:
          "You can copy the extracted text into documents, notes, emails and other applications.",
      },
    ],
  },

  {
    id: "png-to-text",
    slug: "/png-to-text",

    seo: {
      title: "PNG to Text Converter Online | Free OCR | OCRMint",
      description:
        "Convert PNG images to editable text online with OCRMint. Extract text from PNG files quickly and privately.",
      keywords: [
        "png to text",
        "png to text converter",
        "convert png to text",
        "png ocr",
        "extract text from png",
      ],
      canonical: "/png-to-text",
      robots: "index,follow",
    },

    hero: {
      title: "Convert PNG to Text Online",
      description:
        "Extract editable text from PNG images quickly with OCRMint. Use the converter directly in your browser without creating an account.",
    },

    features: {
      heading: "A Simple PNG to Text Converter",
      description:
        "Turn text contained in PNG images into editable text with a straightforward OCR workflow.",

      items: [
        {
          title: "Free PNG OCR",
          description:
            "Extract text from PNG images without a subscription or sign-up.",
        },
        {
          title: "Privacy Focused",
          description:
            "Your image can be processed locally in your browser whenever possible.",
        },
        {
          title: "Fast Extraction",
          description:
            "Get readable text from supported PNG images in seconds.",
        },
        {
          title: "Copy and Reuse",
          description:
            "Copy the extracted text into documents, notes, messages or other applications.",
        },
      ],
    },

    useCases: [
      "Screenshots",
      "Digital Notes",
      "Scanned Pages",
      "Diagrams With Text",
      "Forms",
      "Study Materials",
    ],

    howItWorks: {
      heading: "How PNG to Text Conversion Works",

      steps: [
        {
          title: "Choose a PNG Image",
          description:
            "Select the PNG image containing the text you want to extract.",
        },
        {
          title: "OCRMint Extracts the Text",
          description:
            "OCRMint analyses the PNG and identifies readable text within the image.",
        },
        {
          title: "Copy the Result",
          description:
            "Review the extracted text and copy it into the application or document you need.",
        },
      ],
    },

    relatedTools: [
      "/image-to-text",
      "/jpg-to-text",
      "/jpeg-to-text",
      "/screenshot-to-text",
    ],

    cta: {
      heading: "Convert Your PNG to Text",
      description:
        "Extract the text from your PNG image and make it editable.",
      buttonText: "Convert PNG",
    },

    faq: [
      {
        question: "Can I convert a PNG image to text for free?",
        answer:
          "Yes. OCRMint provides a free PNG to text conversion tool.",
      },
      {
        question: "Do I need an account to use the PNG to text converter?",
        answer:
          "No. OCRMint is designed to let you use the tool without creating an account.",
      },
      {
        question: "Can I copy the extracted text?",
        answer:
          "Yes. Once the text has been extracted, you can copy it and use it in other documents or applications.",
      },
    ],
  },

  {
    id: "jpeg-to-text",
    slug: "/jpeg-to-text",

    seo: {
      title: "JPEG to Text Converter Online | Free OCR | OCRMint",
      description:
        "Convert JPEG images to editable text online with OCRMint. Extract text from JPEG files quickly and privately.",
      keywords: [
        "jpeg to text",
        "jpeg to text converter",
        "convert jpeg to text",
        "jpeg ocr",
        "extract text from jpeg",
      ],
      canonical: "/jpeg-to-text",
      robots: "index,follow",
    },

    hero: {
      title: "Convert JPEG to Text Online",
      description:
        "Extract editable text from JPEG images quickly with OCRMint. Convert your JPEG image directly in your browser without creating an account.",
    },

    features: {
      heading: "A Simple JPEG to Text Converter",
      description:
        "OCRMint makes it easy to extract readable text from JPEG images and reuse it wherever you need.",

      items: [
        {
          title: "Free JPEG OCR",
          description:
            "Extract text from JPEG images without paying for a subscription.",
        },
        {
          title: "No Sign-Up Required",
          description:
            "Start converting your JPEG image without creating an account.",
        },
        {
          title: "Privacy Focused",
          description:
            "Your image can be processed locally in your browser whenever possible.",
        },
        {
          title: "Easy Text Extraction",
          description:
            "Turn readable text in your JPEG image into editable text you can copy and reuse.",
        },
      ],
    },

    useCases: [
      "Scanned Documents",
      "Photographed Pages",
      "Receipts",
      "Printed Notes",
      "Forms",
      "Screenshots",
    ],

    howItWorks: {
      heading: "How JPEG to Text Conversion Works",

      steps: [
        {
          title: "Select a JPEG Image",
          description:
            "Choose the JPEG image containing the text you want to extract.",
        },
        {
          title: "OCRMint Processes the Image",
          description:
            "OCRMint analyses the image and identifies readable text.",
        },
        {
          title: "Copy the Extracted Text",
          description:
            "Review the result and copy the extracted text into your preferred application.",
        },
      ],
    },

    relatedTools: [
      "/image-to-text",
      "/jpg-to-text",
      "/png-to-text",
      "/screenshot-to-text",
    ],

    cta: {
      heading: "Convert Your JPEG to Text",
      description:
        "Extract readable text from your JPEG image and make it editable.",
      buttonText: "Convert JPEG",
    },

    faq: [
      {
        question: "Can I convert JPEG to text for free?",
        answer:
          "Yes. OCRMint provides a free JPEG to text conversion tool.",
      },
      {
        question: "Is JPEG different from JPG?",
        answer:
          "JPEG and JPG refer to the same image format. The different file extensions are both commonly used for JPEG images.",
      },
      {
        question: "Do I need to sign up to convert a JPEG?",
        answer:
          "No. OCRMint is designed to let you use the converter without creating an account.",
      },
    ],
  },

  {
    id: "screenshot-to-text",
    slug: "/screenshot-to-text",

    seo: {
      title: "Screenshot to Text Converter | Free OCR | OCRMint",
      description:
        "Extract text from screenshots online with OCRMint. Convert screenshots into editable text quickly, privately and for free.",
      keywords: [
        "screenshot to text",
        "screenshot text extractor",
        "extract text from screenshot",
        "screenshot ocr",
        "image screenshot to text",
        "convert screenshot to text",
      ],
      canonical: "/screenshot-to-text",
      robots: "index,follow",
    },

    hero: {
      title: "Convert Screenshots to Text",
      description:
        "Extract readable text from screenshots and turn it into editable text directly in your browser. Free, fast and easy to use.",
    },

    features: {
      heading: "Extract Text From Screenshots Easily",
      description:
        "OCRMint lets you turn text captured in screenshots into editable text without manually typing everything again.",

      items: [
        {
          title: "Free Screenshot OCR",
          description:
            "Extract text from screenshots without subscriptions or unnecessary sign-up steps.",
        },
        {
          title: "Works in Your Browser",
          description:
            "Process your screenshot directly through the OCRMint web interface.",
        },
        {
          title: "Useful for Digital Content",
          description:
            "Extract text from webpages, applications, messages, documents and other screen captures.",
        },
        {
          title: "Copy the Result",
          description:
            "Take the extracted text and reuse it in notes, documents, emails or other applications.",
        },
      ],
    },

    useCases: [
      "Webpage Screenshots",
      "App Screenshots",
      "Chat Screenshots",
      "Online Documents",
      "Study Materials",
      "Software Interfaces",
    ],

    howItWorks: {
      heading: "How Screenshot to Text Works",

      steps: [
        {
          title: "Upload Your Screenshot",
          description:
            "Select a screenshot containing the text you want to extract.",
        },
        {
          title: "OCRMint Reads the Text",
          description:
            "OCRMint analyses the screenshot and identifies readable text within it.",
        },
        {
          title: "Copy the Extracted Text",
          description:
            "Review the OCR result and copy the text into the document or application you need.",
        },
      ],
    },

    relatedTools: [
      "/image-to-text",
      "/jpg-to-text",
      "/png-to-text",
      "/jpeg-to-text",
    ],

    cta: {
      heading: "Have a Screenshot With Text?",
      description:
        "Upload it to OCRMint and turn the visible text into editable content.",
      buttonText: "Extract Screenshot Text",
    },

    faq: [
      {
        question: "Can I convert a screenshot to text for free?",
        answer:
          "Yes. OCRMint provides a free screenshot-to-text OCR tool.",
      },
      {
        question: "What kind of screenshots can I use?",
        answer:
          "You can use screenshots containing readable printed or digital text, including screenshots of webpages, applications, messages and documents.",
      },
      {
        question: "Will OCR work on every screenshot?",
        answer:
          "OCR accuracy depends on image quality, text size, contrast, layout and other factors. Clear screenshots with readable text generally produce better results.",
      },
      {
        question: "Do I need to type the text manually?",
        answer:
          "No. OCRMint automatically attempts to detect and extract readable text from the screenshot.",
      },
    ],
  },
];