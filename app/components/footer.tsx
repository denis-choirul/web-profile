import { LuMail, LuPhone, LuMapPin } from "react-icons/lu";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { Container } from "@/app/components/container";
import { site } from "@/app/data/site";

const socials = [
  { label: "GitHub", href: site.socials.github, Icon: FaGithub },
  { label: "LinkedIn", href: site.socials.linkedin, Icon: FaLinkedin },
  { label: "WhatsApp", href: site.socials.whatsapp, Icon: FaWhatsapp },
];

function Ruler() {
  // a row of tick marks with a green dot in the middle, like the reference
  return (
    <div className="relative mt-16 flex items-end justify-center gap-[6px] opacity-70">
      {Array.from({ length: 41 }).map((_, i) => {
        const major = i % 5 === 0;
        const mid = i === 20;
        return (
          <span
            key={i}
            className="w-px bg-ink/30"
            style={{ height: major ? 12 : 6 }}
            aria-hidden={!mid}
          />
        );
      })}
      <span
        className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink"
        aria-hidden="true"
      />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 py-14 print:hidden">
      <Container>
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div className="max-w-xs">
            <p className="font-display text-xl font-semibold text-ink">
              {site.shortName}
              <span className="text-ink/40">.</span>
            </p>
            <p className="mt-2 text-sm text-text-muted">
              © {new Date().getFullYear()} {site.name}. Built with Next.js,
              shipped from Yogyakarta.
            </p>
          </div>

          <div className="flex flex-col gap-8 sm:flex-row sm:gap-16">
            {/* Contact */}
            <div>
              <p className="font-display text-base font-semibold text-ink">
                Contact
              </p>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={site.socials.email}
                    className="flex items-center gap-2.5 text-text transition-colors hover:text-ink"
                  >
                    <LuMail className="size-4 shrink-0 text-ink-soft" />
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={site.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-text transition-colors hover:text-ink"
                  >
                    <LuPhone className="size-4 shrink-0 text-ink-soft" />
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5 text-text">
                  <LuMapPin className="size-4 shrink-0 text-ink-soft" />
                  {site.location}
                </li>
              </ul>
            </div>

            {/* Social */}
            <div>
              <p className="font-display text-base font-semibold text-ink">
                Social
              </p>
              <div className="mt-3 flex gap-2">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-9 items-center justify-center rounded-lg bg-ink/[0.06] text-ink/70 ring-1 ring-ink/10 transition-colors hover:bg-ink/10 hover:text-ink"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Ruler />
      </Container>
    </footer>
  );
}
