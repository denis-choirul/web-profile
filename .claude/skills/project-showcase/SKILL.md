---
name: project-showcase
description: Use when adding a project to this portfolio's Work section, or refreshing a project's card thumbnail, case-study screenshots, gallery, summary, or category, especially when given a path to the project's source code or its live URL.
---

# Project Showcase

## Overview

Each project on Home gets a designed 16:10 card thumbnail and a case study
page (`/work/<slug>`) with real screens. Both are built from code and config
in this repo, so the expensive part (judgment) happens once and re-captures
are one command. Zelio is the finished reference: `captures/zelio.json`,
`thumbnails/zelio/index.html`, the `zelio` entry in `app/data/projects.ts`.

**Division of labor.** Choosing screens, writing copy, and judging the result
need taste; running the app, capturing, and rendering are mechanical. Do the
mechanical steps exactly as written here and spend thinking on the rest.

## The Steps

### 1. Read the project (no edits there)

From the source path, find: how it runs (`package.json`, README, `.env.example`,
Docker), brand colors (`globals.css` / theme), logo (SVG component or file),
font files, and which pages show it off. Check for existing showcase assets
(folders like `showcase/`, `samples/`, marketing renders). Never modify, commit
to, or copy source code out of the other project. Only screenshots, its logo,
open-licensed fonts, and its own sample images come into this repo.

### 2. Run it on a separate port

Start its dev server in the background on a free port (Zelio: `3100`; this
site uses `3000`). For apps behind a login: seed dummy data and log in as a
demo user. Real client data (names, salaries, amounts, faces) never goes into a
screenshot. If the app can't run locally, use a staging URL or demo account;
use a production URL only for public, login-free pages.

### 3. Write `captures/<slug>.json` and run it

Copy the shape of `captures/zelio.json`. Each shot is a page plus optional
`upload` / `actions` (`click`, `fill`, `scrollTo`, `wait`) and one or more
`out` files (all `.jpg`). Show tools **in use**, not empty states: upload a
file and press the button, fill the form, scroll to the result.

```bash
bun run capture <slug>               # all shots, then .captures/<slug>-contact.jpg
bun run capture <slug> <shot-name>   # redo one shot
```

Review **only** `.captures/<slug>-contact.jpg` (one low-res image of every
shot). Open a full-size shot only to check one specific detail. Fix the config
and re-run the failing shot by name.

Outputs go to:
- `thumbnails/<slug>/screens/*.jpg`: screens used inside the thumbnail
- `public/work/<slug>/*.jpg`: case-study gallery (desktop `1440x900@2`, mobile `390x844@3`)

Stop the project's dev server when captures are final.

### 4. Build the thumbnail

Copy `thumbnails/zelio/` to `thumbnails/<slug>/`, keep the structure, and
restyle it with the project's brand: background color, logo, font
(`fonts/`, open license only), tagline, and which screens sit in the frames.

```bash
bun run thumbnails <slug>    # -> public/work/<slug>.png, clears the dev image cache
```

The card shows the thumbnail at about 470px wide, so text in the 1600px
source must be large: wordmark around 90px, tagline around 44px. The tagline
names what a user can do (features), not how it is built.

### 5. Wire the data (`app/data/projects.ts`)

| Field | What goes in |
|---|---|
| `thumbnail` | `/work/<slug>.png` |
| `category` | What the product is ("Image & PDF Toolkit", "HR Management System"), not a quality ("Privacy-first") |
| `summary` | One line, about 60 chars, leading with features or a number: "40+ tools to compress photos, remove backgrounds, and sign PDFs" |
| `gallery` | Desktop shots with a one-sentence caption each, then mobile shots with `device: "mobile"` and a 2 to 4 word caption |
| `url` | Live site, if public |

A case study in `app/data/portfolio.ts` (same slug) adds stats, problem and
approach, and highlights to the detail page automatically.

### 6. Verify

```bash
bunx tsc --noEmit && bun run lint
bun run capture --url http://localhost:3000/ --out .captures/review-home.jpg --full
bun run capture --url http://localhost:3000/work/<slug> --out .captures/review-<slug>.jpg --full
```

Check: the card reads clearly at card size; the thumbnail is not stale (if it
is, `bun run thumbnails <slug>` again: it clears the cache); detail page text and
images share the same edges. If the project is in the CV (`resume` field), run
`bun run cv`.

## Common Mistakes

| Symptom | Cause | Fix |
|---|---|---|
| A black "N" circle in the corner of screenshots | Next.js dev indicator | `bun run capture` removes it; for other frameworks add a `remove` step for their overlay |
| Card still shows the old thumbnail | next/image caches by URL | `bun run thumbnails` clears it; reload the page |
| Heading cut off at the top of a shot | Sticky header covers it | Raise `offset` on `scrollTo` (130 to 150 works for most) |
| Screens look empty and dull | Captured the initial state | Add `upload` + `click`, or `fill`, so the tool shows a result |
| Thumbnail text unreadable on the card | Sized for 1600px, not for 470px | Wordmark around 90px, tagline around 44px |
| Visitors can't tell what the project is | Category or tagline describes the tech | Name the features a user gets |
| Third-party characters or stock in a demo | Grabbed the first sample image found | Use the project's own showcase images, or plain photos you can publish |
| Real names or amounts in a client screenshot | Captured a production database | Dummy data, a demo account, or staging |
