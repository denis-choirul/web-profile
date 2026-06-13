import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { projects, getProject } from "@/app/data/projects";
import { techIcons } from "@/app/lib/tech-icons";
import { ProjectCover } from "@/app/components/project-cover";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        {/* Hero */}
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            {project.category}
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-none tracking-tight text-ink sm:text-6xl">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-text/75">
            {project.tagline}
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <span>
              <span className="font-semibold text-ink">Role</span>{" "}
              <span className="text-text-muted">{project.role}</span>
            </span>
            <span>
              <span className="font-semibold text-ink">Year</span>{" "}
              <span className="text-text-muted">{project.year}</span>
            </span>
            <span className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => {
                const Icon = techIcons[t];
                return (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 rounded-full bg-ink/[0.06] px-2.5 py-1 text-xs font-medium text-ink/85"
                  >
                    {Icon && <Icon className="size-3 shrink-0 text-ink/50" />}
                    {t}
                  </span>
                );
              })}
            </span>
          </div>
        </Reveal>

        {/* Hero visual */}
        <Reveal delay={0.2}>
          <div className="mt-12 overflow-hidden rounded-[var(--radius-card)]">
            <ProjectCover project={project} variant="hero" />
          </div>
        </Reveal>

        {/* Overview */}
        <Reveal>
          <h2 className="mt-16 font-display text-2xl font-bold text-ink">
            Overview
          </h2>
          <p className="mt-4 leading-relaxed text-text/80">{project.overview}</p>
        </Reveal>

        {/* What I did */}
        <Reveal>
          <h2 className="mt-12 font-display text-2xl font-bold text-ink">
            What I did
          </h2>
          <ul className="mt-5 space-y-4">
            {project.contributions.map((c) => (
              <li key={c} className="flex gap-3 leading-relaxed text-text/80">
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 font-mono text-text-muted"
                >
                  ✓
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Next project */}
        <Reveal>
          <Link
            href={`/work/${next.slug}`}
            className="group mt-16 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-8"
          >
            <span>
              <span className="text-sm text-text-muted">Next project</span>
              <span className="mt-1 block font-display text-2xl font-bold text-ink sm:text-3xl">
                {next.title}
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </span>
          </Link>
        </Reveal>
      </div>
    </Container>
  );
}
