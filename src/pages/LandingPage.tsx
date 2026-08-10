import { useParams } from "react-router-dom";

import { tools } from "@/data/tools";
import LandingRenderer from "@/components/landing/LandingRenderer";
import { NotFound } from "@/pages/NotFound";

export default function LandingPage() {
  const { toolSlug } = useParams<{ toolSlug: string }>();

  const tool = tools.find(
    (item) => item.slug === `/${toolSlug}`
  );

  if (!tool) {
    return <NotFound />;
  }

  return <LandingRenderer tool={tool} />;
}