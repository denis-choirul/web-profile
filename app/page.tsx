import Link from "next/link";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { HomeWork } from "@/app/components/home-work";
import { TechStack } from "@/app/components/tech-stack";
import { HomeExperience } from "@/app/components/home-experience";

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
              I build web products end to end, from the database schema to the
              server it runs on. Then I keep them alive.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              {/* Plain <a>: a file download, not a page navigation */}
              <a
                href="/resume.pdf"
                download="Denis-Choirul-Ramadhani-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-ink-soft"
              >
                Download resume
                <span aria-hidden="true">↓</span>
              </a>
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

      {/* Work: every project; the nav's "Work" links to #work */}
      <section id="work" className="scroll-mt-20">
        <Container className="py-12 sm:py-16">
          <Reveal>
            <SectionHeading size="sm">Work</SectionHeading>
            <p className="mt-3 max-w-lg text-text-muted">
              Things I&apos;ve shipped end to end, from the schema to the server
              they run on.
            </p>
          </Reveal>

          <div className="mt-10">
            <HomeWork />
          </div>
        </Container>
      </section>

      {/* Work experience */}
      <Container className="py-12 sm:py-16">
        <Reveal>
          <SectionHeading size="sm">Experience</SectionHeading>
          <p className="mt-3 max-w-lg text-text-muted">
            Six-plus years building and running production web apps, mostly
            backend.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10">
            <HomeExperience />
          </div>
        </Reveal>
      </Container>

      {/* Tech stack */}
      <Container className="py-12 sm:py-16">
        <Reveal>
          <SectionHeading size="sm">Tech Stack</SectionHeading>
          <p className="mt-3 max-w-lg text-text-muted">
            What I reach for, from the database all the way to the deploy.
          </p>
        </Reveal>
        <div className="mt-10">
          <TechStack />
        </div>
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
