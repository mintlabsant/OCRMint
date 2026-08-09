import { Helmet } from "react-helmet-async";

interface StructuredDataProps {
  name: string;
  description: string;
  url: string;
  faq?: {
    question: string;
    answer: string;
  }[];
}

const SITE_URL = "https://ocr-mint.vercel.app";

export function StructuredData({
  name,
  description,
  url,
  faq = [],
}: StructuredDataProps) {
  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "OCR",
    operatingSystem: "Web Browser",
    url,
    description,
    creator: {
      "@type": "Organization",
      name: "Mint Labs",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "OCRMint",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: url,
      },
    ],
  };

  const faqSchema =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(softwareApplication)}
      </script>

      <script type="application/ld+json">
        {JSON.stringify(breadcrumb)}
      </script>

      {faqSchema && (
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      )}
    </Helmet>
  );
}