import Link from "next/link";
import type { Project } from "@/app/data/projects";
import { ProjectCover } from "@/app/components/project-cover";

export function WorkCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-card ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectCover project={project} />
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-text/80">
          {project.tagline}
        </p>
      </div>
    </Link>
  );
}
