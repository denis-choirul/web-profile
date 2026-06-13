import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { SectionHeading } from "@/app/components/section-heading";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Notes and write-ups on building software: backend, frontend, and the infra in between.",
};

export default function NotesPage() {
  return (
    <>
      <section>
        <Container className="py-16 sm:py-24">
          <Reveal>
            <SectionHeading as="h1">Notes</SectionHeading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-text/80">
              Thoughts and write-ups on building software: backend, frontend, and
              the infra in between.
            </p>
          </Reveal>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <Reveal>
          <div className="rounded-[var(--radius-card)] border border-dashed border-ink/20 bg-card/50 p-12 text-center sm:p-20">
            <p className="font-display text-3xl font-semibold text-ink">
              First note in progress.
            </p>
            <p className="mx-auto mt-3 max-w-md text-text-muted">
              I&apos;m drafting a few write-ups about things I&apos;ve built and
              learned. Check back soon, or say{" "}
              <Link
                href="/contact"
                className="text-ink underline underline-offset-4"
              >
                hi
              </Link>{" "}
              in the meantime.
            </p>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
