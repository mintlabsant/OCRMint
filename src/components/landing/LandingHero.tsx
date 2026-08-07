interface LandingHeroProps {
  title: string;
  description: string;
}

export default function LandingHero({
  title,
  description,
}: LandingHeroProps) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">

        <h1 className="text-5xl font-bold">
          {title}
        </h1>

        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400">
          {description}
        </p>

      </div>
    </section>
  );
}