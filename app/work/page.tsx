import type { Metadata } from "next";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { WorkCard } from "@/app/components/work-card";
import { projects } from "@/app/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected production projects: ERPs, marketplaces, and internal tools built end to end.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <section>
        <Container className="pt-16 pb-6 sm:pt-20 sm:pb-8">
          <Reveal>
            <SectionHeading as="h1">Work</SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-text/80">
              A selection of production apps I&apos;ve shipped, across
              construction, supply chain, dairy, healthcare, education, and
              automotive. Mostly Laravel and Next.js, running on infra I manage
              myself.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container className="pb-16 sm:pb-20">
        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={(i % 2) * 0.08}>
              <WorkCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
