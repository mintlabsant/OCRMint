import {
  LandingHero,
  LandingFeatures,
  LandingUseCases,
  LandingHowItWorks,
  LandingFAQ,
  LandingRelatedTools,
  LandingCTA,
  LandingTemplate,
} from ".";

import type { ToolPage } from "@/data/tools";
import { SEO } from "@/components/SEO";
import { StructuredData } from "@/components/StructuredData";

interface LandingRendererProps {
  tool: ToolPage;
}

const SITE_URL = "https://ocr-mint.vercel.app";

export default function LandingRenderer({
  tool,
}: LandingRendererProps) {
  const canonicalPath =
    tool.seo.canonical || tool.slug;

  const canonicalUrl =
    `${SITE_URL}${canonicalPath}`;

  return (
    <>
      <SEO
        title={tool.seo.title}
        description={tool.seo.description}
        keywords={tool.seo.keywords}
        canonical={canonicalPath}
        robots={tool.seo.robots}
      />

      <StructuredData
        name={tool.seo.title}
        description={tool.seo.description}
        url={canonicalUrl}
        faq={tool.faq}
      />

      <LandingTemplate
        hero={
          <LandingHero
            title={tool.hero.title}
            description={tool.hero.description}
          />
        }

        features={
          <LandingFeatures
            heading={tool.features.heading}
            description={tool.features.description}
            items={tool.features.items}
          />
        }

        useCases={
          <LandingUseCases
            items={tool.useCases}
          />
        }

        howItWorks={
          <LandingHowItWorks
            heading={tool.howItWorks.heading}
            steps={tool.howItWorks.steps}
          />
        }

        faq={
          <LandingFAQ
            items={tool.faq}
          />
        }

        relatedTools={
          <LandingRelatedTools
            tools={tool.relatedTools}
          />
        }

        cta={
          <LandingCTA
            heading={tool.cta.heading}
            description={tool.cta.description}
            buttonText={tool.cta.buttonText}
          />
        }
      />
    </>
  );
}