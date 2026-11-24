import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { ProjectCover } from "@/app/components/project-cover";
import {
  projects,
  getProject,
  accentVar,
  type Project,
} from "@/app/data/projects";
import { caseStudies, type Screenshot } from "@/app/data/portfolio";
import { techIcons } from "@/app/lib/tech-icons";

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
    description: project.summary,
    openGraph: project.thumbnail ? { images: [project.thumbnail] } : undefined,
  };
}

/**
 * Case study. Projects with a case study in app/data/portfolio.ts (the same
 * content as the printable /portfolio) get the full story: stats, problem and
 * approach, engineering highlights. Every project shows its gallery when it
 * has one; the rest fall back to overview + "What I did".
 */
export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const study = caseStudies.find((c) => c.slug === slug);
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const desktop = project.gallery?.filter((s) => s.device !== "mobile") ?? [];
  const mobile = project.gallery?.filter((s) => s.device === "mobile") ?? [];

  return (
    <Container className="py-16 sm:py-24">
      {/* One column, one width: text and images share the same left/right
          edges. Long paragraphs cap their line length but stay left-aligned. */}
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div>
          <Link
            href="/#work"
            className="group mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-ink"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span>
            All work
          </Link>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              {project.category}
            </p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-none tracking-tight text-ink sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-text/80">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 border-y border-ink/10 py-5 text-sm sm:grid-cols-4">
              <Meta label="Role" value={project.role} />
              <Meta label="Year" value={project.year} />
              {study?.status && <Meta label="Status" value={study.status} />}
              {project.url && (
                <div>
                  <dt className="text-text-muted">Live</dt>
                  <dd className="mt-1">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-ink underline underline-offset-4 hover:text-ink-soft"
                    >
                      Visit site ↗
                    </a>
                  </dd>
                </div>
              )}
            </dl>
            <TechList tech={study?.tech ?? project.tech} />
          </Reveal>
        </div>

        {/* Hero visual */}
        <Reveal delay={0.16}>
          <div className="mt-12 overflow-hidden rounded-[var(--radius-card)] ring-1 ring-black/5">
            <Hero project={project} />
          </div>
        </Reveal>

        <div>
          {/* Numbers */}
          {study && (
            <Reveal>
              <div className="mt-14 grid gap-6 sm:grid-cols-3">
                {study.stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-4xl font-bold tracking-tight text-ink">
                      {s.value}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-text-muted">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {/* Story */}
          {study ? (
            <Reveal>
              <div className="mt-14 grid gap-10 sm:grid-cols-2">
                <section>
                  <h2 className="font-display text-2xl font-bold text-ink">
                    The problem
                  </h2>
                  <p className="mt-4 leading-relaxed text-text/80">
                    {study.problem}
                  </p>
                </section>
                <section>
                  <h2 className="font-display text-2xl font-bold text-ink">
                    The approach
                  </h2>
                  <p className="mt-4 leading-relaxed text-text/80">
                    {study.solution}
                  </p>
                </section>
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <h2 className="mt-16 font-display text-2xl font-bold text-ink">
                Overview
              </h2>
              <p className="mt-4 max-w-3xl leading-relaxed text-text/80">
                {project.overview}
              </p>
            </Reveal>
          )}

          {/* Highlights, or what I did */}
          {study ? (
            <Reveal>
              <h2 className="mt-16 font-display text-2xl font-bold text-ink">
                Engineering highlights
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {study.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-black/5"
                  >
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {h.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text/80">
                      {h.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <h2 className="mt-12 font-display text-2xl font-bold text-ink">
                What I did
              </h2>
              <ul className="mt-5 max-w-3xl space-y-4">
                {project.contributions.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 leading-relaxed text-text/80"
                  >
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
          )}
        </div>

        {/* Gallery */}
        {(desktop.length > 0 || mobile.length > 0) && (
          <section className="mt-20">
            <Reveal>
              <h2 className="font-display text-2xl font-bold text-ink">
                Inside {project.title}
              </h2>
            </Reveal>

            <div className="mt-8 space-y-12">
              {desktop.map((shot) => (
                <Reveal key={shot.src}>
                  <figure>
                    <BrowserShot shot={shot} project={project} />
                    <figcaption className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            {mobile.length > 0 && (
              <Reveal>
                <div
                  className="mt-12 rounded-[var(--radius-card)] px-6 py-10 sm:px-10 sm:py-14"
                  style={{ backgroundColor: accentVar[project.accent] }}
                >
                  <p className="text-center text-xs font-semibold uppercase tracking-wider text-black/50">
                    On mobile
                  </p>
                  <div className="mt-8 grid grid-cols-3 gap-4 sm:gap-8">
                    {mobile.map((shot) => (
                      <figure key={shot.src} className="text-center">
                        <div className="mx-auto max-w-56 overflow-hidden rounded-[1.6rem] border-[6px] border-[#1c1b22] bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.5)] sm:border-8">
                          <Image
                            src={shot.src}
                            alt={`${project.title}: ${shot.caption}`}
                            width={1170}
                            height={2532}
                            sizes="(min-width: 1024px) 224px, 30vw"
                            className="h-auto w-full"
                          />
                        </div>
                        <figcaption className="mt-4 text-xs text-black/60 sm:text-sm">
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </section>
        )}

        {/* Previous / next project, and the way back to the list */}
        <nav aria-label="More projects" className="mt-20 border-t border-ink/10 pt-8">
          <div className="grid grid-cols-2 gap-6">
            <ProjectLink project={prev} direction="prev" />
            <ProjectLink project={next} direction="next" />
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/5"
            >
              ← All work
            </Link>
          </div>
        </nav>
      </div>
    </Container>
  );
}

function ProjectLink({
  project,
  direction,
}: {
  project: Project;
  direction: "prev" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group block ${isNext ? "text-right" : ""}`}
    >
      <span className="text-sm text-text-muted">
        {isNext ? "Next project" : "Previous project"}
      </span>
      <span className="mt-1 block font-display text-2xl font-bold text-ink sm:text-3xl">
        {!isNext && (
          <span className="mr-2 inline-block transition-transform group-hover:-translate-x-1">
            ←
          </span>
        )}
        {project.title}
        {isNext && (
          <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
            →
          </span>
        )}
      </span>
      <span className="mt-1 hidden text-sm text-text-muted sm:block">
        {project.summary}
      </span>
    </Link>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-text-muted">{label}</dt>
      <dd className="mt-1 font-medium text-ink">{value}</dd>
    </div>
  );
}

function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {tech.map((t) => {
        const Icon = techIcons[t];
        return (
          <li
            key={t}
            className="flex items-center gap-1.5 rounded-full bg-ink/[0.06] px-2.5 py-1 text-xs font-medium text-ink/85"
          >
            {Icon && <Icon className="size-3 shrink-0 text-ink/50" />}
            {t}
          </li>
        );
      })}
    </ul>
  );
}

/** Designed thumbnail if there is one, else the raw cover in a frame, else the placeholder. */
function Hero({ project }: { project: Project }) {
  if (project.thumbnail) {
    return (
      <Image
        src={project.thumbnail}
        alt={`${project.title} overview`}
        width={1600}
        height={1000}
        sizes="(min-width: 1024px) 896px, 95vw"
        loading="eager"
        className="h-auto w-full"
      />
    );
  }
  if (project.cover) {
    return (
      <div
        className="px-6 pt-8 sm:px-10 sm:pt-10"
        style={{ backgroundColor: accentVar[project.accent] }}
      >
        <BrowserShot
          shot={{ src: project.cover, caption: "" }}
          project={project}
          eager
          flush
        />
      </div>
    );
  }
  return <ProjectCover project={project} variant="hero" />;
}

function BrowserShot({
  shot,
  project,
  eager = false,
  flush = false,
}: {
  shot: Screenshot;
  project: Project;
  eager?: boolean;
  /** sits on a colored hero panel: no bottom corners */
  flush?: boolean;
}) {
  return (
    <div
      className={
        flush
          ? "overflow-hidden rounded-t-lg bg-white shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] ring-1 ring-black/10"
          : "overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/10"
      }
    >
      <div className="flex h-7 items-center gap-1.5 border-b border-black/5 bg-[#f6f6f4] px-3">
        <span className="size-2.5 rounded-full bg-black/15" />
        <span className="size-2.5 rounded-full bg-black/15" />
        <span className="size-2.5 rounded-full bg-black/15" />
      </div>
      {/* width/height are the intrinsic ratio only; h-auto keeps each image's own */}
      <Image
        src={shot.src}
        alt={
          shot.caption
            ? `${project.title}: ${shot.caption}`
            : `${project.title} screenshot`
        }
        width={2880}
        height={1800}
        sizes="(min-width: 1024px) 896px, 95vw"
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-full"
      />
    </div>
  );
}
