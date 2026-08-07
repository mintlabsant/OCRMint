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

interface LandingRendererProps {
  tool: ToolPage;
}

export default function LandingRenderer({
  tool,
}: LandingRendererProps) {
  return (
    <>
      <SEO
        title={tool.seo.title}
        description={tool.seo.description}
        keywords={tool.seo.keywords}
        canonical={tool.seo.canonical}
        image={tool.seo.image}
        robots={tool.seo.robots}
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