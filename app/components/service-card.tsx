"use client";

import { useState } from "react";
import { ServiceMockup, type ServiceKind } from "@/app/components/service-mockup";
import { accentVar, type Accent } from "@/app/data/projects";
import { techIcons } from "@/app/lib/tech-icons";

export type Service = {
  kind: ServiceKind;
  accent: Accent;
  eyebrow: string;
  title: string;
  blurb: string;
  tags: string[];
};

/**
 * Per-kind mockup placement. On mobile every card uses a wide, centered,
 * untilted mockup (the tilt + edge-anchoring only reads well in the asymmetric
 * desktop grid). At `lg` each kind anchors to its own edge with a width and a
 * slight tilt. Data stays centered at all sizes.
 */
const placement: Record<ServiceKind, string> = {
  backend:
    "inset-x-4 -bottom-4 lg:inset-x-auto lg:right-3 lg:-bottom-5 lg:w-[82%] lg:rotate-[2.5deg]",
  frontend:
    "inset-x-4 -bottom-4 lg:inset-x-auto lg:right-2 lg:-bottom-7 lg:w-[80%]",
  infra:
    "inset-x-4 -bottom-4 lg:inset-x-auto lg:left-3 lg:-bottom-6 lg:w-[84%] lg:-rotate-[2deg]",
  data: "inset-x-4 -bottom-3",
};

/**
 * Service / capability card: pastel accent panel with a label up top and a
 * decorative mockup peeking from the bottom that lifts on hover. Hover also
 * drives the infra terminal's typing animation via `active`.
 */
export function ServiceCard({ service }: { service: Service }) {
  const [active, setActive] = useState(false);

  return (
    <div
      className="group relative flex h-full min-h-[400px] flex-col overflow-hidden rounded-[var(--radius-card)] p-6 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] lg:min-h-[372px]"
      style={{ backgroundColor: accentVar[service.accent] }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <div className="relative z-10 max-w-sm">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-black/45">
          {service.eyebrow}
        </p>
        <h3 className="mt-0.5 font-display text-2xl font-semibold tracking-tight text-black/85">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-black/65">
          {service.blurb}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {service.tags.map((t) => {
            const Icon = techIcons[t];
            return (
              <li
                key={t}
                className="flex items-center gap-1.5 rounded-full bg-black/[0.07] px-2.5 py-1 text-xs font-medium text-black/70"
              >
                {Icon && <Icon className="size-3 shrink-0 text-black/55" />}
                {t}
              </li>
            );
          })}
        </ul>
      </div>

      {/* mockup peeks from an edge (varies per kind) and rises on hover */}
      <div
        className={`pointer-events-none absolute transition-transform duration-500 ease-out group-hover:-translate-y-1.5 sm:group-hover:-translate-y-2 ${placement[service.kind]}`}
      >
        <ServiceMockup
          kind={service.kind}
          accent={service.accent}
          active={active}
        />
      </div>
    </div>
  );
}
