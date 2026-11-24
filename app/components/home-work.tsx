import Link from "next/link";
import { Reveal } from "@/app/components/reveal";
import { WorkCard } from "@/app/components/work-card";
import { projects } from "@/app/data/projects";

/**
 * Projects on Home, in two tiers. Showcased projects (a designed thumbnail and
 * a gallery of real screens) get a card. The rest, which can't be shown
 * running, are a compact text list below. Order comes from app/data/projects.ts;
 * adding a `thumbnail` there moves a project up to the cards.
 */
export function HomeWork() {
  const showcased = projects.filter((p) => p.thumbnail);
  const more = projects.filter((p) => !p.thumbnail);

  return (
    <div>
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {showcased.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <WorkCard project={project} />
          </Reveal>
        ))}
      </div>

      {more.length > 0 && (
        <Reveal>
          <h3 className="mt-16 font-display text-lg font-semibold tracking-tight text-ink">
            More work
          </h3>
          <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
            {more.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-base font-semibold tracking-tight text-ink sm:w-40 sm:shrink-0">
                    {project.title}
                  </span>
                  <span className="text-[15px] leading-snug text-text/85 sm:flex-1">
                    {project.summary}
                  </span>
                  <span className="text-xs text-text-muted sm:w-52 sm:shrink-0 sm:text-right">
                    {project.category} · {project.year}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </div>
  );
}
