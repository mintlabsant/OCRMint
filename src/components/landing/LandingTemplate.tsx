import type { ReactNode } from "react";

export interface LandingTemplateProps {
  hero: ReactNode;
  features?: ReactNode;
  howItWorks?: ReactNode;
  faq?: ReactNode;
  relatedTools?: ReactNode;
  cta?: ReactNode;
  useCases?: ReactNode;
}

export default function LandingTemplate({
  hero,
  features,
  howItWorks,
  faq,
  relatedTools,
  cta,
  useCases
}: LandingTemplateProps) {
  return (
    <main className="flex flex-col">
      {hero}

      {features}

      {useCases}

      {howItWorks}

      {faq}

      {relatedTools}

      {cta}
    </main>
  );
}