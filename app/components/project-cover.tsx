import type { IconType } from "react-icons";
import { accentVar, type Project } from "@/app/data/projects";
import { techIcons } from "@/app/lib/tech-icons";

/**
 * Placeholder cover art for a project: accent color, title, category, and the
 * stack logos. Stands in until real screenshots exist. `card` is a compact
 * poster (the title is the card's real title, so it stays legible); `hero` is
 * the larger detail banner where the title is ghosted behind the page heading.
 */
export function ProjectCover({
  project,
  variant = "card",
}: {
  project: Project;
  variant?: "card" | "hero";
}) {
  const hero = variant === "hero";
  const logos = project.tech
    .map((t) => techIcons[t])
    .filter((Icon): Icon is IconType => Boolean(Icon));

  return (
    <div
      aria-hidden={hero ? "true" : undefined}
      className={`relative flex w-full items-center justify-center overflow-hidden ${
        hero ? "aspect-[5/2]" : "aspect-[16/9]"
      }`}
      style={{ backgroundColor: accentVar[project.accent] }}
    >
      <span className="absolute left-4 top-4 text-[10px] font-semibold uppercase tracking-wider text-black/40">
        {project.category}
      </span>

      <span
        className={`px-6 text-center font-display font-bold leading-tight tracking-tight ${
          hero
            ? "text-5xl text-black/15 sm:text-7xl"
            : "text-xl text-black/80 sm:text-2xl"
        }`}
      >
        {project.title}
      </span>

      {logos.length > 0 && (
        <div className="absolute inset-x-0 bottom-3.5 flex flex-wrap items-center justify-center gap-3 px-6 text-black/40">
          {logos.map((Icon, i) => (
            <Icon key={i} className={hero ? "size-6" : "size-4"} />
          ))}
        </div>
      )}
    </div>
  );
}
