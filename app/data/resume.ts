/**
 * The CV, assembled from the same data files as the website.
 *
 * Source of truth: app/data/{site,experience,projects,skills,education}.ts.
 * Rendered three ways, all ATS-friendly:
 *   /resume      HTML page
 *   /resume.pdf  PDF download, rendered on each request (react-pdf)
 *   /resume.md   Markdown; `bun run cv` saves it to Denis_Choirul_Ramadhani_CV.md
 * Never edit the .md by hand.
 */
import { site } from "@/app/data/site";
import { experience } from "@/app/data/experience";
import { projects } from "@/app/data/projects";
import { skills } from "@/app/data/skills";
import { education } from "@/app/data/education";

/** CV-only text that has no place elsewhere on the site. */
const cv = {
  title: "Fullstack Web Developer",
  availability: "Open to remote",
  summary:
    "Fullstack web developer with 6+ years building and shipping production web applications end to end. Strong on backend architecture in PHP and Laravel (REST APIs, Filament admin panels) and in TypeScript (Bun, Elysia, Prisma), and on modern frontends with React, Next.js, and TanStack. Comfortable owning the full delivery cycle, from API design and database modeling to containerized deployment on self-managed VPS infrastructure with Docker, Traefik, and CI/CD.",
};

export type Resume = ReturnType<typeof buildResume>;

export function buildResume() {
  return {
    name: site.name,
    title: cv.title,
    location: site.location,
    availability: cv.availability,
    phone: site.phone,
    email: site.email,
    linkedin: site.socials.linkedin,
    github: site.socials.github,
    website: site.url,
    summary: cv.summary,
    skills: skills.map((g) => ({
      group: g.group,
      items: g.items.map((i) => i.resumeName ?? i.name),
    })),
    experience: experience.map((e) => ({
      role: e.resume?.role ?? e.role,
      org:
        e.resume?.org ??
        (e.place && e.place !== "Remote" ? `${e.company}, ${e.place}` : e.company),
      period: e.period,
      points: e.resume?.points ?? e.points,
    })),
    projects: projects
      .filter((p) => p.resume)
      .map((p) => ({
        title: p.title,
        subtitle: p.resume!.subtitle,
        summary: p.resume!.summary,
        tech: p.tech,
      })),
    education: education.map((e) => ({
      degree: e.resumeDegree,
      school: e.school,
      period: e.period,
    })),
    languages: site.languages,
  };
}

/** Strip the protocol for display ("linkedin.com/in/..."). */
export function bareUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function resumeMarkdown(r: Resume = buildResume()): string {
  const out: string[] = [];
  out.push(`# ${r.name}`, "", `**${r.title}**`, "");
  out.push(
    `- Location: ${r.location} (${r.availability.toLowerCase()})`,
    `- Phone: ${r.phone}`,
    `- Email: ${r.email}`,
    `- LinkedIn: ${r.linkedin}`,
    `- GitHub: ${r.github}`,
    `- Website: ${r.website}`,
    "",
  );
  out.push("## Summary", "", r.summary, "");
  out.push("## Skills", "");
  for (const s of r.skills) out.push(`- **${s.group}:** ${s.items.join(", ")}`);
  out.push("", "## Experience", "");
  for (const e of r.experience) {
    out.push(`### ${e.role}, ${e.org}`, `*${e.period}*`, "");
    for (const p of e.points) out.push(`- ${p}`);
    out.push("");
  }
  out.push("## Selected Projects", "");
  for (const p of r.projects) {
    out.push(`### ${p.title}, ${p.subtitle}`, p.summary, `**Tech:** ${p.tech.join(", ")}`, "");
  }
  out.push("## Education", "");
  for (const e of r.education) out.push(`### ${e.degree}`, `${e.school}, ${e.period}`, "");
  out.push("## Languages", "", r.languages, "");
  return out.join("\n");
}
