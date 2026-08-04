import { useNavigate } from "react-router-dom";
import { Button, Container, Section } from "@/components/ui";
import { SEO } from "@/components/seo/SEO";

export function NotFound() {
  const navigate = useNavigate();

  return (
    <>
      <SEO
        title="404 – Page Not Found | OCRMint"
        description="The page you're looking for doesn't exist."
        canonical="/404"
      />

      <main>
        <Section className="py-24 sm:py-32">
          <Container narrow className="flex flex-col items-center text-center gap-6">

            <span className="text-7xl font-bold text-primary">
              404
            </span>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Page Not Found
            </h1>

            <p className="max-w-xl text-text-secondary">
              Sorry, the page you're looking for doesn't exist or may have been moved.
            </p>

            <Button
              size="lg"
              onClick={() => navigate("/")}
            >
              Return Home
            </Button>

          </Container>
        </Section>
      </main>
    </>
  );
}