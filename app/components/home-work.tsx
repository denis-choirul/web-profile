import Link from "next/link";
import { Reveal } from "@/app/components/reveal";
import { WorkCard } from "@/app/components/work-card";
import { projects } from "@/app/data/projects";

/**
 * Projects on Home, in two tiers. Showcased projects (a designed thumbnail and
 * a gallery of real screens) get a card. The rest, which can't be shown
 * running, are one quiet line of names below, so they don't compete with the
 * cards. Order comes from app/data/projects.ts; adding a `thumbnail` there
 * moves a project up to the cards.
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
          <p className="mt-12 text-sm leading-relaxed text-text-muted">
            Also built:{" "}
            {more.map((project, i) => (
              <span key={project.slug}>
                {i > 0 && " · "}
                <Link
                  href={`/work/${project.slug}`}
                  className="transition-colors hover:text-ink hover:underline hover:underline-offset-4"
                >
                  {project.title}
                </Link>
              </span>
            ))}
          </p>
        </Reveal>
      )}
    </div>
  );
}
