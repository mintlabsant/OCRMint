interface LandingUseCasesProps {
  heading?: string;
  items: string[];
}

export default function LandingUseCases({
  heading = "Perfect For",
  items,
}: LandingUseCasesProps) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="text-3xl font-bold">
          {heading}
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">

          {items.map((item) => (
            <div
              key={item}
              className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-5
                text-center
                font-medium
                shadow-sm
                transition

                hover:-translate-y-1
                hover:border-primary
                hover:shadow-lg

                dark:border-zinc-700
                dark:bg-zinc-900
              "
            >
              {item}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}