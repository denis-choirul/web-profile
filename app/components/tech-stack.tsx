import { Reveal } from "@/app/components/reveal";
import { skills, type SkillGroup } from "@/app/data/skills";
import type { Accent } from "@/app/data/projects";

const accentBg: Record<Accent, string> = {
  purple: "bg-accent-purple",
  teal: "bg-accent-teal",
  orange: "bg-accent-orange",
  blue: "bg-accent-blue",
  pink: "bg-accent-pink",
  green: "bg-accent-green",
  yellow: "bg-accent-yellow",
};

/**
 * Compact bento: widths alternate per row so it doesn't read as a flat grid.
 *   lg:  [ Backend (4)   ][ Data (2) ]
 *        [ Frontend (3) ][ Infra (3) ]
 * Keyed by group name in app/data/skills.ts; order here sets display order.
 */
const layout: { group: string; span: string }[] = [
  { group: "Backend", span: "lg:col-span-4" },
  { group: "Databases & Storage", span: "lg:col-span-2" },
  { group: "Frontend", span: "lg:col-span-3" },
  { group: "DevOps & Tools", span: "lg:col-span-3" },
];

export function TechStack() {
  const groups = layout
    .map((l) => ({ ...l, data: skills.find((s) => s.group === l.group) }))
    .filter((l): l is typeof l & { data: SkillGroup } => l.data !== undefined);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {groups.map(({ group, span, data }, i) => (
        <Reveal key={group} delay={(i % 2) * 0.07} className={span}>
          <TechCard group={data} />
        </Reveal>
      ))}
    </div>
  );
}

function TechCard({ group }: { group: SkillGroup }) {
  return (
    <div
      className={`${accentBg[group.accent]} flex h-full flex-col rounded-[var(--radius-card)] p-5 ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.35)]`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-xl font-semibold tracking-tight text-black/85">
          {group.short}
        </h3>
        <p className="text-right text-xs text-black/55">{group.blurb}</p>
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {group.items
          .filter((item) => !item.resumeOnly)
          .map((item) => (
            <li
              key={item.name}
              className="flex items-center gap-2 rounded-lg bg-white/45 px-2.5 py-1.5 text-sm font-medium text-black/75 ring-1 ring-black/5 transition-colors hover:bg-white/75"
            >
              {item.Icon && (
                <item.Icon className="size-4 shrink-0 text-black/65" aria-hidden="true" />
              )}
              {item.name}
            </li>
          ))}
      </ul>
    </div>
  );
}
