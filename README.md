# Portfolio

Source of my portfolio site, [deniscr.vercel.app](https://deniscr.vercel.app).
It shows the work I can show (case studies with real screens), and the same
data also produces my CV as an ATS-friendly page, PDF, and Markdown file.

![Home page](docs/screenshot.jpg)

## What's in it

- **The site:** Home (work, experience, tech stack), a case study per project at
  `/work/[slug]`, About, and Contact. Light and dark themes.
- **One source for site and CV.** Everything lives in `app/data/`. The CV is
  served three ways from it: `/resume` (HTML), `/resume.pdf` (rendered with
  react-pdf on each request, so it is never stale), and `/resume.md`.
- **A CV check.** `bun run cv` rewrites the Markdown CV and reads the text layer
  of the live PDF: my name and every section must be there, in order, with no
  hyphen-split words, the way an ATS parser reads it.
- **A printable portfolio** at `/portfolio`: one A4 page per case study.
- **Showcase tooling.** Most of my work is for clients and the code is private,
  so I show it with screenshots taken from seeded demo data.
  `bun run capture` drives headless Chrome over the DevTools protocol (no extra
  dependencies), and `bun run thumbnails` renders the card thumbnails from small
  HTML files.

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4,
`@react-pdf/renderer`, `motion`, and [bun](https://bun.sh) as the package
manager. Six runtime dependencies.

## Getting started

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # production build
bun run lint
```

Optional tools: Chrome or Chromium for `capture` and `thumbnails`, and
`poppler-utils` (`pdftotext`) for the PDF check in `bun run cv`.

## Changing content

Edit `app/data/`, not the pages:

| File | What it holds |
| --- | --- |
| `site.ts` | Name, contact details, social links |
| `experience.ts`, `education.ts`, `skills.ts` | Career and skills |
| `projects.ts` | Projects and their case-study basics |
| `portfolio.ts` | The longer write-ups for the printable portfolio |
| `resume.ts` | CV-only text and the Markdown builder |

Where the CV needs different wording from the web, entries have optional
`resume` fields instead of a second copy. After a content change, run the site
and then `bun run cv`; `Denis_Choirul_Ramadhani_CV.md` is generated, so it is
not edited by hand.

## Project layout

```
app/
  components/        cards, mockups, nav, footer
  data/              content, the single source for site and CV
  work/[slug]/       case study pages
  portfolio/         printable A4 portfolio
  resume/ resume.pdf/ resume.md/   the CV in three formats
captures/            screenshot configs, one per project
thumbnails/          card thumbnail sources (HTML rendered to PNG)
scripts/             cv.mjs, capture.mjs, thumbnails.mjs
docs/                design notes: plan, content, color themes
public/              images, logos, project screenshots
```

## Notes

- **Client work is private.** The screenshots of Effima, Bayarinaja, Curva-S,
  and the others come from local demo databases with made-up data. The
  `captures/*.json` files point to `/path/to/app` because those apps are not in
  this repository.
- **Built with Claude Code.** `AGENTS.md` and `.claude/skills/` hold the
  conventions and the showcase workflow I give it, and are kept in the repo on
  purpose.
- **Inspiration.** The playful capability-card layout of the first design was
  inspired by [seanhalpin.xyz](https://www.seanhalpin.xyz/).

## License

Copyright (c) 2026 Denis Choirul Ramadhani. All rights reserved. The source is
public so you can read it. Please do not republish the text, screenshots, logos,
or photos, and ask first if you want to reuse the code.
