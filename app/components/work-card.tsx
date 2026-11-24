import Image from "next/image";
import Link from "next/link";
import type { IconType } from "react-icons";
import { accentVar, type Project } from "@/app/data/projects";
import { techIcons } from "@/app/lib/tech-icons";
import { cn } from "@/app/lib/cn";

/**
 * Project card: the 16:10 thumbnail carries the visual weight; below it only
 * the name, a one-line summary, and category/year. Description, role, and
 * stack live on the case study.
 */
export function WorkCard({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="overflow-hidden rounded-[var(--radius-card)] ring-1 ring-black/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]">
        <Thumbnail project={project} />
      </div>
      <div className="mt-4 px-1">
        <h3 className="font-display text-lg font-semibold tracking-tight text-ink">
          {project.title}
        </h3>
        <p className="mt-1 text-[15px] leading-snug text-text/85">{project.summary}</p>
        <p className="mt-1.5 text-xs text-text-muted">
          {project.category} · {project.year}
        </p>
      </div>
    </Link>
  );
}

/**
 * 16:10 thumbnail: the designed `thumbnail` when there is one, otherwise the
 * raw `cover` screenshot, otherwise a placeholder in the project's accent.
 */
function Thumbnail({ project }: { project: Project }) {
  const src = project.thumbnail ?? project.cover;

  return (
    <div
      className="relative aspect-[16/10] w-full"
      style={{ backgroundColor: accentVar[project.accent] }}
    >
      {src ? (
        <Image
          src={src}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 95vw"
          className={cn(
            "transition-transform duration-500 ease-out group-hover:scale-[1.03]",
            project.thumbnail ? "object-cover" : "object-cover object-left-top",
          )}
        />
      ) : (
        <Placeholder project={project} />
      )}
    </div>
  );
}

/** Stand-in until a thumbnail exists: title and stack logos on the accent. */
function Placeholder({ project }: { project: Project }) {
  const logos = project.tech
    .map((t) => techIcons[t])
    .filter((Icon): Icon is IconType => Boolean(Icon));

  return (
    <div
      aria-hidden="true"
      className="flex h-full flex-col items-center justify-center gap-3"
    >
      <span className="font-display text-2xl font-bold tracking-tight text-black/25">
        {project.title}
      </span>
      {logos.length > 0 && (
        <div className="flex items-center gap-3 text-black/30">
          {logos.map((Icon, i) => (
            <Icon key={i} className="size-5" />
          ))}
        </div>
      )}
    </div>
  );
}
