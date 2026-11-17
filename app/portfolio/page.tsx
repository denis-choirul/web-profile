import type { Metadata } from "next";
import Image from "next/image";
import { LuMail, LuPhone, LuMapPin, LuGlobe } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { site } from "@/app/data/site";
import {
  caseStudies,
  type CaseStudy,
  type Screenshot,
} from "@/app/data/portfolio";
import { accentVar } from "@/app/data/projects";
import { techIcons } from "@/app/lib/tech-icons";
import { cn } from "@/app/lib/cn";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Printable portfolio of selected case studies.",
  robots: { index: false, follow: false },
};

/** One A4 sheet. On screen it floats as a paper card; in print it's a page. */
function Sheet({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "sheet relative mx-auto flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-bg-soft px-[16mm] py-[14mm] text-text shadow-xl ring-1 ring-ink/10 print:shadow-none print:ring-0",
        className,
      )}
    >
      {children}
    </section>
  );
}

function SheetFooter({ page }: { page: number }) {
  return (
    <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-3 text-[9px] text-text-muted">
      <span>{site.name} · Portfolio</span>
      <span className="flex items-center gap-3">
        <a
          href={site.url}
          className="flex items-center gap-1 hover:text-ink-soft"
        >
          <LuGlobe className="size-2.5 shrink-0" />
          {site.url.replace("https://", "")}
        </a>
        <span>{String(page).padStart(2, "0")}</span>
      </span>
    </div>
  );
}

function TechPill({ label }: { label: string }) {
  const Icon = techIcons[label];
  return (
    <span className="flex items-center gap-1 rounded-full bg-ink/[0.07] px-2 py-0.5 text-[10px] font-medium text-ink/85">
      {Icon && <Icon className="size-2.5 shrink-0 text-ink/50" />}
      {label}
    </span>
  );
}

function CoverSheet({ pages }: { pages: Record<string, number> }) {
  const contacts = [
    { Icon: LuMail, label: site.email, href: site.socials.email },
    { Icon: LuPhone, label: site.phone, href: site.socials.whatsapp },
    { Icon: LuGlobe, label: site.url.replace("https://", ""), href: site.url },
    {
      Icon: FaLinkedin,
      label: "in/denis-choirul-ramadhani",
      href: site.socials.linkedin,
    },
    { Icon: FaGithub, label: "denis-choirul", href: site.socials.github },
    { Icon: LuMapPin, label: site.location },
  ];

  return (
    <Sheet>
      <div
        aria-hidden="true"
        className="bg-mesh pointer-events-none absolute inset-x-0 top-0 h-[140mm]"
        style={{
          maskImage: "linear-gradient(to bottom, #000 60%, transparent)",
        }}
      />
      <div className="relative">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
          Portfolio · {new Date().getFullYear()}
        </p>
        <h1 className="mt-[34mm] font-display text-[44pt] font-bold leading-[0.95] text-ink">
          {site.name}
        </h1>
        <p className="mt-4 font-display text-xl font-medium text-ink-soft">
          {site.role}
        </p>
        <p className="mt-6 max-w-[140mm] text-[12pt] leading-relaxed text-text/80">
          {site.blurb}
        </p>
      </div>

      <div className="relative mt-[22mm]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-text-muted">
          Selected work
        </p>
        <ol className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
          {caseStudies.map((c) => (
            <li key={c.slug} className="flex items-baseline gap-4 py-2.5">
              <span className="font-mono text-[10px] text-text-muted">
                {String(pages[c.slug]).padStart(2, "0")}
              </span>
              <span className="font-display text-base font-bold text-ink">
                {c.title}
              </span>
              <span className="text-xs text-text-muted">{c.category}</span>
              <span className="ml-auto text-xs text-text-muted">{c.year}</span>
            </li>
          ))}
        </ol>
      </div>

      <ul className="relative mt-auto grid grid-cols-2 gap-x-8 gap-y-2 text-[11px] text-text/80">
        {contacts.map(({ Icon, label, href }) => (
          <li key={label} className="flex items-center gap-2">
            <Icon className="size-3.5 shrink-0 text-ink/60" />
            {href ? (
              <a href={href} className="hover:text-ink-soft">
                {label}
              </a>
            ) : (
              label
            )}
          </li>
        ))}
      </ul>
    </Sheet>
  );
}

/**
 * Zelio's architecture: everything inside the device boundary; the server
 * only ever serves static assets and the model weights.
 */
function ZelioDiagram() {
  const box = "fill-[var(--bg-soft)] stroke-[var(--ink)]";
  return (
    <svg
      viewBox="0 0 520 170"
      className="w-full"
      role="img"
      aria-label="Zelio architecture: files are processed inside the browser on the user's device; the server only serves static pages and model weights."
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
        </marker>
      </defs>
      <g fontFamily="var(--font-inter)" fill="var(--ink)">
        {/* device boundary */}
        <rect
          x="4"
          y="4"
          width="372"
          height="162"
          rx="14"
          fill="none"
          stroke="var(--ink)"
          strokeOpacity="0.35"
          strokeDasharray="5 4"
        />
        <text x="18" y="24" fontSize="10" fontWeight="600" opacity="0.6">
          USER&apos;S DEVICE · BROWSER
        </text>

        <rect x="18" y="40" width="96" height="48" rx="8" className={box} />
        <text x="66" y="61" fontSize="11" fontWeight="700" textAnchor="middle">
          Tool UI
        </text>
        <text x="66" y="76" fontSize="9" textAnchor="middle" opacity="0.7">
          Next.js · React
        </text>

        <rect x="144" y="40" width="96" height="48" rx="8" className={box} />
        <text x="192" y="61" fontSize="11" fontWeight="700" textAnchor="middle">
          Web Worker
        </text>
        <text x="192" y="76" fontSize="9" textAnchor="middle" opacity="0.7">
          off main thread
        </text>

        <rect x="268" y="34" width="96" height="30" rx="8" className={box} />
        <text x="316" y="53" fontSize="10" fontWeight="700" textAnchor="middle">
          WebGPU · fp16
        </text>
        <rect x="268" y="72" width="96" height="30" rx="8" className={box} />
        <text x="316" y="91" fontSize="10" fontWeight="700" textAnchor="middle">
          WASM fallback
        </text>

        <rect x="18" y="114" width="346" height="38" rx="8" className={box} />
        <text
          x="191"
          y="131"
          fontSize="10"
          fontWeight="700"
          textAnchor="middle"
        >
          pdf-lib · pdf.js · OffscreenCanvas · JSZip
        </text>
        <text x="191" y="144" fontSize="9" textAnchor="middle" opacity="0.7">
          image &amp; PDF processing, all local
        </text>

        <g stroke="var(--ink)" strokeWidth="1.2" fill="none">
          <path d="M114 64H142" markerEnd="url(#arrow)" />
          <path d="M240 56L266 50" markerEnd="url(#arrow)" />
          <path d="M240 72L266 86" markerEnd="url(#arrow)" />
          <path d="M66 88V112" markerEnd="url(#arrow)" />
        </g>

        {/* server side */}
        <rect x="408" y="40" width="108" height="62" rx="8" className={box} />
        <text x="462" y="62" fontSize="11" fontWeight="700" textAnchor="middle">
          Vercel edge
        </text>
        <text x="462" y="77" fontSize="9" textAnchor="middle" opacity="0.7">
          static pages
        </text>
        <text x="462" y="90" fontSize="9" textAnchor="middle" opacity="0.7">
          + model weights
        </text>
        <path
          d="M406 64H378"
          stroke="var(--ink)"
          strokeWidth="1.2"
          fill="none"
          markerEnd="url(#arrow)"
        />
        <text
          x="462"
          y="128"
          fontSize="10"
          fontWeight="700"
          textAnchor="middle"
        >
          ✕ no file uploads
        </text>
        <text x="462" y="142" fontSize="9" textAnchor="middle" opacity="0.7">
          one-way: code in,
        </text>
        <text x="462" y="154" fontSize="9" textAnchor="middle" opacity="0.7">
          nothing out
        </text>
      </g>
    </svg>
  );
}

/**
 * Curva-S's architecture: three client apps on one layered Laravel API, with
 * the shared approval engine, background jobs, and PostgreSQL behind it.
 */
function CurvaSDiagram() {
  const box = "fill-[var(--bg-soft)] stroke-[var(--ink)]";
  const clients = [
    { y: 26, title: "Portal Company", sub: "web · office staff" },
    { y: 72, title: "Portal Project", sub: "web · project team" },
    { y: 118, title: "Mobile App", sub: "field & warehouse" },
  ];
  const services = [
    { y: 26, title: "Approval engine", sub: "handler registry · 7+ modules" },
    {
      y: 72,
      title: "Queue & scheduler",
      sub: "reminders · task expiry · scores",
    },
    { y: 118, title: "PostgreSQL", sub: "multi-company data" },
  ];
  return (
    <svg
      viewBox="0 0 520 162"
      className="w-full"
      role="img"
      aria-label="Curva-S architecture: Portal Company, Portal Project, and the mobile app call one layered REST API, which uses a shared approval engine, a queue and scheduler, and PostgreSQL."
    >
      <defs>
        <marker
          id="arrow-cs"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
        </marker>
      </defs>
      <g fontFamily="var(--font-inter)" fill="var(--ink)">
        <g fontSize="9" fontWeight="600" opacity="0.6">
          <text x="10" y="14">
            CLIENTS
          </text>
          <text x="186" y="14">
            ONE BACKEND
          </text>
          <text x="352" y="14">
            SHARED SERVICES
          </text>
        </g>

        {clients.map((c) => (
          <g key={c.title}>
            <rect
              x="10"
              y={c.y}
              width="130"
              height="36"
              rx="8"
              className={box}
            />
            <text
              x="75"
              y={c.y + 16}
              fontSize="10.5"
              fontWeight="700"
              textAnchor="middle"
            >
              {c.title}
            </text>
            <text
              x="75"
              y={c.y + 28}
              fontSize="8.5"
              textAnchor="middle"
              opacity="0.7"
            >
              {c.sub}
            </text>
          </g>
        ))}

        <rect x="186" y="26" width="138" height="128" rx="10" className={box} />
        <text
          x="255"
          y="44"
          fontSize="10.5"
          fontWeight="700"
          textAnchor="middle"
        >
          REST API · /api/v1
        </text>
        <text x="255" y="57" fontSize="8.5" textAnchor="middle" opacity="0.7">
          Sanctum: web + mobile guards
        </text>
        <text x="255" y="69" fontSize="8.5" textAnchor="middle" opacity="0.7">
          X-Company-Id · X-Project-Id
        </text>
        {["Controller", "Service", "Repository", "Model"].map((layer, i) => (
          <g key={layer}>
            <rect
              x="206"
              y={78 + i * 18}
              width="98"
              height="14"
              rx="4"
              fill="var(--ink)"
              fillOpacity={0.06 + i * 0.04}
            />
            <text
              x="255"
              y={88 + i * 18}
              fontSize="8.5"
              fontWeight="600"
              textAnchor="middle"
            >
              {layer}
            </text>
          </g>
        ))}

        {services.map((c) => (
          <g key={c.title}>
            <rect
              x="352"
              y={c.y}
              width="158"
              height="36"
              rx="8"
              className={box}
            />
            <text
              x="431"
              y={c.y + 16}
              fontSize="10.5"
              fontWeight="700"
              textAnchor="middle"
            >
              {c.title}
            </text>
            <text
              x="431"
              y={c.y + 28}
              fontSize="8.5"
              textAnchor="middle"
              opacity="0.7"
            >
              {c.sub}
            </text>
          </g>
        ))}

        <g stroke="var(--ink)" strokeWidth="1.2" fill="none">
          {clients.map((c) => (
            <path
              key={c.title}
              d={`M140 ${c.y + 18}H184`}
              markerEnd="url(#arrow-cs)"
            />
          ))}
          {services.map((c) => (
            <path
              key={c.title}
              d={`M324 ${c.y + 18}H350`}
              markerEnd="url(#arrow-cs)"
            />
          ))}
        </g>
      </g>
    </svg>
  );
}

const diagrams: Record<
  string,
  { Diagram: () => React.ReactNode; caption: string }
> = {
  zelio: {
    Diagram: ZelioDiagram,
    caption: "Architecture: processing never leaves the browser.",
  },
  "curva-s": {
    Diagram: CurvaSDiagram,
    caption:
      "Architecture: three apps on one layered API, scoped per company and project.",
  },
};

function CaseStudySheet({ study, page }: { study: CaseStudy; page: number }) {
  const { Diagram, caption } = diagrams[study.slug] ?? {};
  return (
    <Sheet>
      {/* header */}
      <div
        className="-mx-[16mm] -mt-[14mm] px-[16mm] pb-[7mm] pt-[11mm]"
        style={{ backgroundColor: accentVar[study.accent] }}
      >
        <div className="flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-black/50">
          <span>{study.category}</span>
          <span>Case study · {String(page).padStart(2, "0")}</span>
        </div>
        <h2 className="mt-5 font-display text-[36pt] font-bold leading-none text-black/85">
          {study.title}
        </h2>
        <p className="mt-3 max-w-[150mm] text-[12pt] leading-snug text-black/70">
          {study.tagline}
        </p>
        <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-[10px] text-black/70">
          <div className="flex gap-1.5">
            <dt className="font-semibold text-black/85">Role</dt>
            <dd>{study.role}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-semibold text-black/85">Year</dt>
            <dd>{study.year}</dd>
          </div>
          {study.status && (
            <div className="flex gap-1.5">
              <dt className="font-semibold text-black/85">Status</dt>
              <dd>{study.status}</dd>
            </div>
          )}
          {study.url && (
            <div className="flex gap-1.5">
              <dt className="font-semibold text-black/85">Live</dt>
              <dd>
                <a href={study.url} className="underline underline-offset-2">
                  {study.url.replace("https://", "")}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>

      {/* problem / solution */}
      <div className="mt-[6mm] grid grid-cols-2 gap-[8mm]">
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
            The problem
          </h3>
          <p className="mt-2 text-[9.5pt] leading-[1.55] text-text/85">
            {study.problem}
          </p>
        </div>
        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
            The approach
          </h3>
          <p className="mt-2 text-[9.5pt] leading-[1.55] text-text/85">
            {study.solution}
          </p>
        </div>
      </div>

      {/* stats */}
      <div className="mt-[5mm] grid grid-cols-3 divide-x divide-ink/10 border-y border-ink/10">
        {study.stats.map((s) => (
          <div key={s.label} className="px-4 py-3 first:pl-0">
            <div className="font-display text-[20pt] font-bold leading-none text-ink">
              {s.value}
            </div>
            <div className="mt-1.5 text-[9.5px] leading-snug text-text-muted">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* visual: the architecture diagram, else the lead screenshot */}
      {Diagram ? (
        <figure className="mt-[5mm] rounded-xl bg-bg px-4 py-3 ring-1 ring-ink/10">
          <Diagram />
          <figcaption className="mt-2 text-[9px] text-text-muted">
            {caption}
          </figcaption>
        </figure>
      ) : (
        study.screenshots[0] && (
          <figure className="mt-[5mm]">
            <BrowserFrame shot={study.screenshots[0]} aspect="aspect-[2.9/1]" />
            <figcaption className="mt-1.5 text-[9px] text-text-muted">
              {study.screenshots[0].caption}
            </figcaption>
          </figure>
        )
      )}

      {/* highlights */}
      <h3 className="mt-[5mm] text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
        Engineering highlights
      </h3>
      <div className="mt-2.5 grid grid-cols-2 gap-x-[8mm] gap-y-3">
        {study.highlights.map((h) => (
          <div key={h.title}>
            <h4 className="font-display text-[11pt] font-bold text-ink">
              {h.title}
            </h4>
            <p className="mt-1 text-[9pt] leading-[1.5] text-text/80">
              {h.body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-[5mm] mb-[4mm] flex flex-wrap gap-1.5">
        {study.tech.map((t) => (
          <TechPill key={t} label={t} />
        ))}
      </div>

      <SheetFooter page={page} />
    </Sheet>
  );
}

/** Screenshots not already used as the case study's lead visual. */
function galleryShots(study: CaseStudy) {
  return diagrams[study.slug] ? study.screenshots : study.screenshots.slice(1);
}

/** A screenshot in a minimal browser chrome, cropped from the top. */
function BrowserFrame({
  shot,
  aspect = "aspect-[2.5/1]",
}: {
  shot: Screenshot;
  aspect?: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg bg-bg ring-1 ring-ink/15">
      <div className="flex items-center gap-1 border-b border-ink/10 px-2.5 py-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 rounded-full bg-ink/20" />
        ))}
      </div>
      <Image
        src={shot.src}
        alt={shot.caption}
        width={1904}
        height={867}
        className={cn(aspect, "w-full object-cover object-top")}
      />
    </div>
  );
}

/** A phone screenshot in a rounded device frame, cropped from the top. */
function PhoneFrame({ shot }: { shot: Screenshot }) {
  return (
    <div className="overflow-hidden rounded-[14px] bg-bg p-1 ring-1 ring-ink/15">
      <Image
        src={shot.src}
        alt={shot.caption}
        width={709}
        height={1600}
        className="aspect-[9/16] w-full rounded-[10px] object-cover object-top"
      />
    </div>
  );
}

function GallerySheet({ study, page }: { study: CaseStudy; page: number }) {
  const shots = galleryShots(study);
  const desktop = shots.filter((s) => s.device !== "mobile");
  const mobile = shots.filter((s) => s.device === "mobile");
  return (
    <Sheet>
      <div className="flex items-baseline justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
        <span>{study.title} · Product screens</span>
        {study.url && (
          <a href={study.url} className="normal-case tracking-normal">
            {study.url.replace("https://", "")}
          </a>
        )}
      </div>
      <div className="mt-[5mm] flex flex-col gap-[5mm]">
        {desktop.map((s) => (
          <figure key={s.src}>
            <BrowserFrame shot={s} />
            <figcaption className="mt-1.5 text-[9px] leading-snug text-text-muted">
              {s.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {(mobile.length > 0 || study.moreHighlights) && (
        <div className="mt-[5mm] flex gap-[6mm]">
          {mobile.map((s) => (
            <figure key={s.src} className="w-[36mm] shrink-0">
              <PhoneFrame shot={s} />
              <figcaption className="mt-1.5 text-[8.5px] leading-snug text-text-muted">
                {s.caption}
              </figcaption>
            </figure>
          ))}
          {study.moreHighlights && (
            <div className="min-w-0 flex-1">
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                Also under the hood
              </h3>
              <div className="mt-2 space-y-2.5">
                {study.moreHighlights.map((h) => (
                  <div key={h.title}>
                    <h4 className="font-display text-[10pt] font-bold text-ink">
                      {h.title}
                    </h4>
                    <p className="mt-0.5 text-[8.5pt] leading-[1.45] text-text/80">
                      {h.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      <SheetFooter page={page} />
    </Sheet>
  );
}

/** Page number where each case study starts (cover is page 1). */
function startPages() {
  const pages: Record<string, number> = {};
  let page = 2;
  for (const study of caseStudies) {
    pages[study.slug] = page;
    page += galleryShots(study).length > 0 ? 2 : 1;
  }
  return pages;
}

export default function PortfolioPage() {
  const pages = startPages();
  return (
    <div className="portfolio flex flex-col gap-10 py-10 print:gap-0 print:py-0">
      <p className="mx-auto max-w-[210mm] px-4 text-center text-sm text-text-muted print:hidden">
        Print this page (Ctrl/⌘ + P) and choose &quot;Save as PDF&quot;. Set
        margins to <strong>None</strong> and turn on{" "}
        <strong>Background graphics</strong>.
      </p>
      <CoverSheet pages={pages} />
      {caseStudies.map((study) => (
        <div key={study.slug} className="contents">
          <CaseStudySheet study={study} page={pages[study.slug]} />
          {galleryShots(study).length > 0 && (
            <GallerySheet study={study} page={pages[study.slug] + 1} />
          )}
        </div>
      ))}
    </div>
  );
}
