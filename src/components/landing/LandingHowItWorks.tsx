interface Step {
  title: string;
  description: string;
}

interface LandingHowItWorksProps {
  heading: string;
  steps: Step[];
}

export default function LandingHowItWorks({
  heading,
  steps,
}: LandingHowItWorksProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="text-3xl font-bold text-center">
          {heading}
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">

          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-zinc-700 dark:bg-zinc-900"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
                {index + 1}
              </div>

              <h3 className="text-xl font-semibold">
                {step.title}
              </h3>

              <p className="mt-3 text-slate-600 dark:text-slate-400">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}