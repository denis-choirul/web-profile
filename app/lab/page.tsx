import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { SectionHeading } from "@/app/components/section-heading";

export const metadata: Metadata = {
  title: "Lab",
  description: "Experiments, side projects, and things built for the fun of it.",
};

export default function LabPage() {
  return (
    <>
      <section>
        <Container className="py-16 sm:py-24">
          <Reveal>
            <SectionHeading as="h1">Lab</SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-text/80">
              A spot for experiments, side projects, and things built just for the
              fun of it.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <Reveal>
          <div className="rounded-[var(--radius-card)] border border-dashed border-ink/20 bg-card/50 p-12 text-center sm:p-20">
            <p className="font-display text-3xl font-semibold text-ink">
              Nothing here yet.
            </p>
            <p className="mx-auto mt-3 max-w-md text-text-muted">
              I&apos;m tinkering on a few things, and they&apos;ll show up here soon.
              In the meantime, the production work is over on{" "}
              <Link href="/#work" className="text-ink underline underline-offset-4">
                the work page
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
