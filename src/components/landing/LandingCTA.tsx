import { Link } from "react-router-dom";

interface LandingCTAProps {
  heading: string;
  description: string;
  buttonText: string;
}

export default function LandingCTA({
  heading,
  description,
  buttonText,
}: LandingCTAProps) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-5xl px-6">

        <div className="rounded-3xl bg-primary px-8 py-16 text-center text-white">

          <h2 className="text-4xl font-bold">
            {heading}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/90">
            {description}
          </p>

          <Link
            to="/"
            className="mt-10 inline-flex rounded-xl bg-white px-8 py-4 font-semibold text-primary transition hover:scale-[1.03]"
          >
            {buttonText}
          </Link>

        </div>

      </div>
    </section>
  );
}