import Link from "next/link";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { ServiceCard, type Service } from "@/app/components/service-card";
import { WorkCard } from "@/app/components/work-card";
import { TechMarquee } from "@/app/components/tech-marquee";
import { HomeExperience } from "@/app/components/home-experience";
import { projects, type Project } from "@/app/data/projects";

const selectedWork: Project[] = ["mazaraat", "curva-s", "star-winner"]
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is Project => p !== undefined);

const services: (Service & { span: string })[] = [
  {
    kind: "backend",
    accent: "teal",
    eyebrow: "Backend",
    title: "APIs & Services",
    blurb:
      "REST APIs, auth, and business logic built to last, mostly in Laravel and Go.",
    tags: ["Laravel", "Go", "REST"],
    span: "lg:col-span-2",
  },
  {
    kind: "frontend",
    accent: "purple",
    eyebrow: "Frontend",
    title: "Web Interfaces",
    blurb:
      "Typed, responsive UIs with React and Next.js that feel quick and look sharp.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind"],
    span: "lg:col-span-3",
  },
  {
    kind: "infra",
    accent: "orange",
    eyebrow: "Infra & DevOps",
    title: "Ship & Run",
    blurb:
      "Containerized deploys on self managed VPS with Docker, Traefik, and CI/CD.",
    tags: ["Docker", "Traefik", "nginx", "CI/CD"],
    span: "lg:col-span-3",
  },
  {
    kind: "data",
    accent: "blue",
    eyebrow: "Data",
    title: "Databases & Storage",
    blurb:
      "Schema design and data modeling across SQL and NoSQL, tuned for real load.",
    tags: ["PostgreSQL", "Redis", "MongoDB", "MinIO"],
    span: "lg:col-span-2",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section>
        <Container className="py-24 text-center sm:py-32">
          <Reveal>
            <h1 className="font-display text-5xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-7xl">
              Hi. I&apos;m Denis.
              <br />a fullstack dev.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-text/75">
              I build it, ship it, and keep it alive.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <Link
                href="/work"
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink-soft"
              >
                View work
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-ink-soft"
              >
                say hi
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* What I do */}
      <Container className="py-12 sm:py-16">
        <Reveal>
          <SectionHeading size="sm">What I do</SectionHeading>
          <p className="mt-3 max-w-3xl text-text-muted">
            I build and run web products end to end. Here&apos;s where I&apos;m
            strongest, from the database
            <br />
            all the way to the deploy.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 2) * 0.08}
              className={service.span}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Work experience */}
      <Container className="py-12 sm:py-16">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionHeading size="sm">Experience</SectionHeading>
              <p className="mt-3 max-w-lg text-text-muted">
                Six-plus years building and running production web apps, mostly
                backend.
              </p>
            </div>
            <a
              href="/Denis_Choirul_Ramadhani_CV.pdf"
              download="Denis-Choirul-Ramadhani-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink-soft"
            >
              Download Resume
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10">
            <HomeExperience />
          </div>
        </Reveal>
      </Container>

      {/* Tech stack (logos only) */}
      <Container className="py-8 sm:py-10">
        <Reveal>
          <TechMarquee />
        </Reveal>
      </Container>

      {/* Selected work */}
      <Container className="py-12 sm:py-16">
        <Reveal>
          <SectionHeading size="sm">Featured Work</SectionHeading>
          <p className="mt-3 max-w-lg text-text-muted">
            A few things I&apos;ve shipped end to end, from the schema to the
            server they run on.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {selectedWork.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 3) * 0.08}>
              <WorkCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-ink transition-colors hover:text-ink-soft"
            >
              View all work
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </Container>

      {/* Closing CTA */}
      <Container className="py-12 sm:py-20">
        <Reveal>
          <div className="overflow-hidden rounded-[var(--radius-card)] bg-ink px-8 py-14 text-center sm:px-12 sm:py-20">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-bg sm:text-5xl">
              Got something to build?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-bg/70">
              I&apos;m open to remote work and interesting problems. Tell me what
              you&apos;re making.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
            >
              Say hello
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
