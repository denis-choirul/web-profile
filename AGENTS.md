<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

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
- After any content change, with `bun run dev` running, run `bun run cv`. It rewrites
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
`bun run capture <slug>` (config in `captures/<slug>.json`), card thumbnails from
`bun run thumbnails <slug>` (source in `thumbnails/<slug>/index.html`), both
rendered by headless Chrome. Use the project's own brand and screens captured
with dummy data, never real client data.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
