import { Navigate, useParams } from "react-router-dom";

import { tools } from "@/data/tools";
import LandingRenderer from "@/components/landing/LandingRenderer";

export default function LandingPage() {
  const { toolSlug } = useParams();

  const tool = tools.find(
    (tool) => tool.slug === `/${toolSlug}`
  );

  if (!tool) {
    return <Navigate to="/404" replace />;
  }

  return <LandingRenderer tool={tool} />;
}