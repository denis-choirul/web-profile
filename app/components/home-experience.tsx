"use client";

import { useId, useState } from "react";
import { CompanyLogo } from "@/app/components/company-logo";
import { cn } from "@/app/lib/cn";
import { experience } from "@/app/data/experience";

/**
 * Work-experience ledger for the home page. Every company is always visible as
 * one row (period, logo, role, company); only the bullets under it open and
 * close. The most recent job starts open, and several can be open at once so
 * they can be compared. Content comes from app/data/experience.ts.
 */
export function HomeExperience() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const baseId = useId();

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className="divide-y divide-ink/10 border-y border-ink/10">
      {experience.map((job, i) => {
        const isOpen = open.has(i);
        const panelId = `${baseId}-${i}`;
        const [from, to] = job.period.split(" - ");
        const place = job.place === "Remote" ? "Remote" : `${job.place}, Indonesia`;

        return (
          <li key={job.company}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="group flex w-full items-center gap-4 py-5 text-left transition-colors sm:gap-6"
            >
              <span className="hidden w-32 shrink-0 text-sm leading-snug text-text-muted tabular-nums sm:block">
                {from}
                <br />
                {to ? `– ${to}` : ""}
              </span>

              <CompanyLogo
                logo={job.logo}
                name={job.company}
                initials={job.initials}
                accent={job.accent}
                className="size-11 shrink-0 text-sm sm:size-12"
              />

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-display text-lg font-semibold text-ink sm:text-xl">
                    {job.role}
                  </span>
                  <span className="rounded-full bg-ink/8 px-2.5 py-0.5 text-xs font-medium text-ink ring-1 ring-ink/10">
                    {job.tag}
                  </span>
                </span>
                <span className="mt-0.5 block text-sm text-ink-soft">
                  {job.company}
                  <span className="text-text-muted"> · {place}</span>
                </span>
                <span className="mt-0.5 block text-xs text-text-muted sm:hidden">
                  {job.period}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "shrink-0 text-text-muted transition-transform duration-300 group-hover:text-ink",
                  isOpen && "rotate-180",
                )}
              >
                ↓
              </span>
            </button>

            {/* grid-rows 0fr -> 1fr animates the height without measuring */}
            <div
              id={panelId}
              role="region"
              aria-label={`${job.role}, ${job.company}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-in-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <ul className="space-y-2 pb-6 sm:pl-[calc(8rem+1.5rem+3rem+1.5rem)]">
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
          </li>
        );
      })}
    </ul>
  );
}
