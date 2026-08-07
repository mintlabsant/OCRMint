import { Link } from "react-router-dom";

interface LandingRelatedToolsProps {
  tools: string[];
}

function formatTitle(slug: string) {
  return slug
    .replace("/", "")
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

export default function LandingRelatedTools({
  tools,
}: LandingRelatedToolsProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="text-3xl font-bold text-center">
          Related Tools
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {tools.map((tool) => (
            <Link
              key={tool}
              to={tool}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-primary dark:border-zinc-700 dark:bg-zinc-900"
            >
              <h3 className="font-semibold">
                {formatTitle(tool)}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Explore our {formatTitle(tool).toLowerCase()} tool.
              </p>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}