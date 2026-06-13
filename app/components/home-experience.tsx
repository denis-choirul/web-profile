"use client";

import { useRef, useState } from "react";
import { CompanyLogo } from "@/app/components/company-logo";
import { cn } from "@/app/lib/cn";
import { experience } from "@/app/data/experience";

const COLLAPSED = "34rem";

/**
 * Work-experience timeline for the home page. Collapsed by default to roughly
 * two and a half entries with a fade; "Show more" expands it with a smooth
 * height transition (max-height animated to the measured content height).
 */
export function HomeExperience() {
  const [expanded, setExpanded] = useState(false);
  const [maxHeight, setMaxHeight] = useState<string>(COLLAPSED);
  const innerRef = useRef<HTMLDivElement>(null);

  // Animate max-height to/from the measured content height for a smooth reveal.
  const toggle = () => {
    const full = innerRef.current?.scrollHeight ?? 0;
    if (!expanded) {
      setMaxHeight(`${full}px`);
      setExpanded(true);
    } else {
      // pin to a concrete height first (it may be "none"), then collapse
      setMaxHeight(`${full}px`);
      setExpanded(false);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setMaxHeight(COLLAPSED)),
      );
    }
  };

  // Once open, drop the cap so a resize/reflow can't clip the content.
  const onTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.propertyName === "max-height" && expanded) setMaxHeight("none");
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={innerRef}
          onTransitionEnd={onTransitionEnd}
          className="overflow-hidden transition-[max-height] duration-700 ease-in-out"
          style={{ maxHeight }}
        >
          {experience.map((job, i) => {
            const last = i === experience.length - 1;
            return (
              <div key={job.company} className="flex gap-5 sm:gap-6">
                {/* timeline rail: logo as node, line connecting to the next */}
                <div className="flex flex-col items-center">
                  <CompanyLogo
                    logo={job.logo}
                    name={job.company}
                    initials={job.initials}
                    accent={job.accent}
                    className="size-12 shrink-0 text-sm sm:size-14 sm:text-base"
                  />
                  {!last && (
                    <span
                      className="mt-2 w-px flex-1 bg-ink/15"
                      aria-hidden="true"
                    />
                  )}
                </div>

                {/* content */}
                <div className={cn("flex-1", last ? "pb-2" : "pb-12")}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {job.role}
                    </h3>
                    <span className="rounded-full bg-ink/8 px-2.5 py-0.5 text-xs font-medium text-ink ring-1 ring-ink/10">
                      {job.tag}
                    </span>
                  </div>
                  <p className="mt-1 font-medium text-ink-soft">{job.company}</p>
                  <p className="mt-0.5 text-sm text-text-muted">{job.period}</p>
                  <p className="text-sm text-text-muted">
                    {job.place === "Remote"
                      ? "Remote"
                      : `${job.place}, Indonesia`}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {job.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-sm leading-relaxed text-text/85"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink/40" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {!expanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-bg" />
        )}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.05]"
        >
          {expanded ? "Show less" : "Show more"}
          <span
            aria-hidden="true"
            className={cn("transition-transform", expanded && "rotate-180")}
          >
            ↓
          </span>
        </button>
      </div>
    </div>
  );
}
