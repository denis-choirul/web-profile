<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Content and CV stay in sync

`app/data/` is the single source of truth for the website **and** the CV:
`site.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `education.ts`, with
CV-only text (title, summary) in `resume.ts`. The CV is served three ways:
`/resume` (HTML), `/resume.pdf` (rendered on each request, so the download is
always current), and `/resume.md`.

- Change content in `app/data/` only. Never hand-edit
  `Denis_Choirul_Ramadhani_CV.md`: it is generated. There is no stored PDF;
  link to `/resume.pdf`.
- When the CV needs different wording from the web, use the optional `resume`
  fields (`experience[].resume`, `projects[].resume`, `skills[].resumeName`,
  `resumeOnly`, `education[].resumeDegree`) instead of a separate copy.
- A project appears under "Selected Projects" on the CV only if it has a
  `resume` field.
- After any content change, with `pnpm dev` running, run `pnpm cv`. It rewrites
  the .md and runs the ATS check on `/resume.pdf` (name and every section in
  the text layer, in order, no hyphen-split words). Commit the .md with the
  content change.
- Keep both CV layouts ATS-friendly: one column, plain text, standard headings,
  no icons, charts, or skill bars, contact details in the body, no
  hyphenation. Aim for 2 pages. The HTML layout is `app/resume/page.tsx`; the
  PDF layout is `app/resume.pdf/resume-document.tsx`. Change both together.

# Project showcase (thumbnails, screenshots, case studies)

To add or refresh a project in the Work section, follow the project skill
`.claude/skills/project-showcase/SKILL.md`. In short: screens come from
`pnpm capture <slug>` (config in `captures/<slug>.json`), card thumbnails from
`pnpm thumbnails <slug>` (source in `thumbnails/<slug>/index.html`), both
rendered by headless Chrome. Use the project's own brand and screens captured
with dummy data, never real client data.
