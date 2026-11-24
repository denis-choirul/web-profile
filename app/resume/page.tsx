import type { Metadata } from "next";
import { bareUrl, buildResume } from "@/app/data/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "Denis Choirul Ramadhani, Fullstack Web Developer. Resume.",
};

/**
 * ATS-friendly CV: one column, plain text, standard section headings, no
 * icons or graphics, contact details in the body. Content comes from
 * app/data via buildResume(). The downloadable PDF
 * (/resume.pdf) is a separate react-pdf layout of the same data.
 */
export default function ResumePage() {
  const r = buildResume();

  return (
    <div className="py-10 print:py-0">
      <p className="mx-auto mb-6 max-w-[210mm] px-4 text-center text-sm text-text-muted print:hidden">
        Plain, ATS-friendly version of my CV.{" "}
        <a
          href="/resume.pdf"
          download="Denis-Choirul-Ramadhani-Resume.pdf"
          className="font-medium text-ink underline underline-offset-2"
        >
          Download PDF
        </a>
      </p>

      <article className="resume mx-auto w-full max-w-[210mm] bg-white px-[16mm] py-[14mm] font-[Arial,Helvetica,sans-serif] text-[10pt] leading-[1.35] text-[#111] shadow-xl ring-1 ring-black/10 print:max-w-none print:p-0 print:shadow-none print:ring-0">
        <header>
          <h1 className="text-[20pt] font-bold leading-tight">{r.name}</h1>
          <p className="mt-0.5 text-[12pt]">{r.title}</p>
          <p className="mt-1.5">
            {r.location} · {r.availability}
          </p>
          <p>
            {r.phone} · <a href={`mailto:${r.email}`}>{r.email}</a> ·{" "}
            <a href={r.linkedin}>{bareUrl(r.linkedin)}</a>
          </p>
          <p>
            <a href={r.github}>{bareUrl(r.github)}</a> ·{" "}
            <a href={r.website}>{bareUrl(r.website)}</a>
          </p>
        </header>

        <Section title="Summary">
          <p>{r.summary}</p>
        </Section>

        <Section title="Skills">
          <ul>
            {r.skills.map((s) => (
              <li key={s.group}>
                <strong>{s.group}:</strong> {s.items.join(", ")}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          {r.experience.map((e) => (
            <div key={`${e.role}-${e.org}`} className="mt-3 first:mt-0">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-bold">{e.role}</h3>
                <span className="shrink-0">{e.period}</span>
              </div>
              <p>{e.org}</p>
              <ul className="mt-1 list-disc pl-5">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Selected Projects">
          {r.projects.map((p) => (
            <div key={p.title} className="mt-2.5 break-inside-avoid first:mt-0">
              <h3 className="font-bold">
                {p.title}, {p.subtitle}
              </h3>
              <p>{p.summary}</p>
              <p>
                <strong>Tech:</strong> {p.tech.join(", ")}
              </p>
            </div>
          ))}
        </Section>

        <Section title="Education">
          {r.education.map((e) => (
            <div key={e.degree} className="mt-2 first:mt-0">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-bold">{e.degree}</h3>
                <span className="shrink-0">{e.period}</span>
              </div>
              <p>{e.school}</p>
            </div>
          ))}
        </Section>

        <Section title="Languages">
          <p>{r.languages}</p>
        </Section>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-4">
      <h2 className="mb-1.5 border-b border-[#111] pb-0.5 text-[11pt] font-bold uppercase tracking-wide">
        {title}
      </h2>
      {children}
    </section>
  );
}
