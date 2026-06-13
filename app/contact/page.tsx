import type { Metadata } from "next";
import { Container } from "@/app/components/container";
import { Reveal } from "@/app/components/reveal";
import { site } from "@/app/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Denis Choirul Ramadhani.",
};

const links = [
  {
    label: "Email",
    value: site.email,
    href: site.socials.email,
    accent: "var(--accent-teal)",
  },
  {
    label: "WhatsApp",
    value: site.phone,
    href: site.socials.whatsapp,
    accent: "var(--accent-green)",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "denis-choirul-ramadhani",
    href: site.socials.linkedin,
    accent: "var(--accent-blue)",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <section>
      <Container className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-7xl">
              Let&apos;s talk.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-text/80">
              Got a project, a role, or just want to nerd out about building
              things? My inbox is open, and I&apos;m based in {site.location}{" "}
              and open to remote.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {links.map((l, i) => (
              <Reveal key={l.label} delay={i * 0.08}>
                <a
                  href={l.href}
                  target={l.external ? "_blank" : undefined}
                  rel={l.external ? "noopener noreferrer" : undefined}
                  className="group block overflow-hidden rounded-[var(--radius-card)] bg-card ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]"
                >
                  <div className="h-2" style={{ backgroundColor: l.accent }} />
                  <div className="p-5">
                    <p className="font-display text-base font-semibold text-ink">
                      {l.label}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-sm text-text-muted transition-colors group-hover:text-ink">
                      <span className="truncate">{l.value}</span>
                      {l.external && (
                        <span aria-hidden="true" className="shrink-0 text-xs">
                          ↗
                        </span>
                      )}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
