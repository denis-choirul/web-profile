"use client";

import { useRef, useState } from "react";
import { Reveal } from "@/app/components/reveal";
import { WorkCard } from "@/app/components/work-card";
import { cn } from "@/app/lib/cn";
import { projects } from "@/app/data/projects";

/** Cards shown before "Show more". Order comes from app/data/projects.ts. */
const INITIAL = 4;

/**
 * Every project on Home: the first few up front, the rest behind "Show more"
 * (same pattern as the experience timeline).
 */
export function HomeWork() {
  const [expanded, setExpanded] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);
  const shown = expanded ? projects : projects.slice(0, INITIAL);
  const hidden = projects.length - INITIAL;

  const toggle = () => {
    // when collapsing, bring the grid back into view instead of leaving the
    // reader stranded far below it
    if (expanded) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setExpanded(!expanded);
  };

  return (
    <div ref={topRef} className="scroll-mt-24">
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {shown.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <WorkCard project={project} />
          </Reveal>
        ))}
      </div>

      {hidden > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.05]"
          >
            {expanded ? "Show less" : `Show ${hidden} more`}
            <span
              aria-hidden="true"
              className={cn("transition-transform", expanded && "rotate-180")}
            >
              ↓
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
