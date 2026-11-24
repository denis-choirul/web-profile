"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Reveal } from "@/app/components/reveal";
import { WorkCard } from "@/app/components/work-card";
import { cn } from "@/app/lib/cn";
import { projects } from "@/app/data/projects";

/**
 * Projects on Home, in two tiers. Showcased projects (a designed thumbnail and
 * a gallery of real screens) are always shown as cards. The rest, which can't
 * be shown running, stay behind "Show more" as a plain text list, so they don't
 * compete with the cards. Order comes from app/data/projects.ts; adding a
 * `thumbnail` there moves a project up to the cards.
 */
export function HomeWork() {
  const [expanded, setExpanded] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const showcased = projects.filter((p) => p.thumbnail);
  const more = projects.filter((p) => !p.thumbnail);

  const toggle = () => {
    // when collapsing, keep the reader near the cards instead of far below the list
    if (expanded) moreRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setExpanded(!expanded);
  };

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
        <div ref={moreRef} className="mt-8 scroll-mt-24">
          {expanded && (
            <ul className="mb-6 divide-y divide-ink/10 border-y border-ink/10">
              {more.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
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
          )}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={toggle}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.05]"
            >
              {expanded ? "Show less" : "Show more"}
              <span aria-hidden="true" className={cn("transition-transform", expanded && "rotate-180")}>
                ↓
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
