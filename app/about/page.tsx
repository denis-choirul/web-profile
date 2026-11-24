import type { Metadata } from "next";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { SectionHeading } from "@/app/components/section-heading";
import { site } from "@/app/data/site";
import { education } from "@/app/data/education";

export const metadata: Metadata = {
  title: "About",
  description:
    "Denis Choirul Ramadhani, fullstack developer with 6+ years across backend, frontend, and self-managed infra.",
};

const stats = [
  { value: "6", label: "Years experience" },
  { value: "30", label: "Projects shipped" },
  { value: "8", label: "Industry domains" },
];

const bio: {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}[] = [
  { label: "Based in", value: site.location },
  { label: "Languages", value: site.languages },
  { label: "Available", value: "Open to remote" },
  {
    label: "WhatsApp",
    value: site.phone,
    href: site.socials.whatsapp,
    external: true,
  },
  { label: "Email", value: site.email, href: site.socials.email },
];

export default function AboutPage() {
  return (
    <Container>
      {/* Narrower than other pages, but left-aligned to the same gutter. */}
      <div className="mx-auto max-w-2xl">
        {/* Hero */}
        <section className="pt-16 pb-6 sm:pt-24 sm:pb-8">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-wider text-text-muted">
              {site.name}
            </p>
            <h1 className="mt-2 font-display text-5xl font-semibold leading-none tracking-tight text-ink sm:text-6xl">
              I&apos;m Denis.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg leading-relaxed text-text/80">
              I like owning the whole thing: turning a messy problem into clean
              data models, honest APIs, and an interface that makes sense, then
              sticking around to keep it running. The unglamorous parts are kind
              of my favorite.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <dl className="mt-8 border-t border-ink/10">
              {bio.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-0.5 border-b border-ink/10 py-2.5 sm:flex-row sm:gap-6"
                >
                  <dt className="shrink-0 text-sm text-text-muted sm:w-28">
                    {row.label}
                  </dt>
                  <dd className="flex-1 text-sm text-ink/85">
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.external ? "_blank" : undefined}
                        rel={row.external ? "noopener noreferrer" : undefined}
                        className="transition-colors hover:text-ink-soft"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* Stats */}
        <Reveal>
          <div className="grid grid-cols-3 gap-4 py-6 text-center sm:gap-6 sm:py-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl">
                  {s.value}
                  <span className="text-ink-soft">+</span>
                </p>
                <p className="mt-1.5 text-xs text-text-muted sm:mt-2 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Education */}
        <section className="py-12 sm:py-16">
          <Reveal>
            <SectionHeading size="sm">Education</SectionHeading>
          </Reveal>
          <div className="mt-10 space-y-4">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={(i % 2) * 0.06}>
                <div className="flex flex-col justify-between gap-1 rounded-[var(--radius-card)] bg-card p-6 ring-1 ring-black/5 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {e.degree}
                    </h3>
                    <p className="mt-1 text-text-muted">{e.school}</p>
                  </div>
                  <span className="text-sm text-text-muted">{e.period}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </Container>
  );
}
