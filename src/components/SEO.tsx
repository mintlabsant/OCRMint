import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  image?: string;
  robots?: string;
}

const SITE_NAME = "OCRMint";
const SITE_URL = "https://ocr-mint.vercel.app";

export function SEO({
  title,
  description,
  keywords = [],
  canonical = "/",
  image,
  robots = "index,follow",
}: SEOProps) {
  const url = `${SITE_URL}${canonical}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      {keywords.length > 0 && (
        <meta
          name="keywords"
          content={keywords.join(", ")}
        />
      )}

      <meta
        name="robots"
        content={robots}
      />

      <link
        rel="canonical"
        href={url}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:site_name"
        content={SITE_NAME}
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:url"
        content={url}
      />

      {image && (
        <meta
          property="og:image"
          content={`${SITE_URL}${image}`}
        />
      )}

      <meta
        name="twitter:card"
        content="summary"
      />

      <meta
        name="twitter:title"
        content={title}
      />

      <meta
        name="twitter:description"
        content={description}
      />

      {image && (
        <meta
          name="twitter:image"
          content={`${SITE_URL}${image}`}
        />
      )}
    </Helmet>
  );
}