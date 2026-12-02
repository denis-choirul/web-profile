# Site Content Brief: Denis Choirul Ramadhani Portfolio

This document describes **all the content and design intent** of this personal
portfolio site, written so another AI agent can rebuild it in a different stack,
layout, or style. It is framework-agnostic: copy, structure, and tone are the
source of truth, not the current Next.js implementation.

> Writing rule for any generated copy: do **not** use em dashes or en dashes.
> Rephrase with commas, colons, periods, or parentheses. Plain hyphens are fine
> for date ranges (`Jun 2022 - Present`), slugs, and CLI flags.

---

## 1. Who this is for

A personal site for **Denis Choirul Ramadhani**, a fullstack web developer with
6+ years of experience. The site should read as the portfolio of someone who
owns features end to end, from database schema to deployment. Confident but not
flashy, technical but human. Reference inspiration: seanhalpin.xyz (playful,
card-driven, interactive product-shot mockups), adapted for a backend-leaning
fullstack dev.

---

## 2. Identity and contact

| Field      | Value |
|------------|-------|
| Full name  | Denis Choirul Ramadhani |
| Short name | Denis |
| Role       | Fullstack Developer |
| Location   | Klaten / Yogyakarta, Indonesia |
| Email      | denis.choirul.r@gmail.com |
| GitHub     | https://github.com/denis-choirul (handle: denis-choirul) |
| LinkedIn   | https://www.linkedin.com/in/denis-choirul-ramadhani/ (handle: denis-choirul-ramadhani) |
| Status     | Open to remote |

**One-line blurb (reusable anywhere):**
> Fullstack developer with 6+ years shipping production web apps end to end.
> Laravel & Filament on the backend, Next.js & TypeScript up front, all running
> on self-managed Docker + Traefik infra.

---

## 3. Information architecture

Five top-level pages plus the home page. Navigation order:

1. **Work** (`/work`) - project case studies
2. **About** (`/about`) - bio, experience, skills, education
3. **Lab** (`/lab`) - experiments / side projects (currently empty placeholder)
4. **Notes** (`/notes`) - write-ups / blog (currently empty placeholder)
5. **Contact** (`/contact`) - ways to reach out
6. **Home** (`/`) - hero + "What I do" capability cards

---

## 4. Home page (`/`)

### Hero
- Heading (two lines): `Hi. I'm Denis.` / `a fullstack dev.`
- Subtitle: `I build and run web apps end to end, from API to deploy.`
- Primary CTA: **View work** -> `/work`
- Secondary CTA: **say hi ->** -> `/contact`
- Centered layout, large display heading. Kept deliberately simple.

### "What I do" section
- Section heading: **What I do**
- Intro: `I build and run web products end to end. Here's where I'm strongest,
  from the database all the way to the deploy.`
- Four **interactive capability cards** laid out asymmetrically (Sean Halpin
  style). Each card is a solid accent color, has an eyebrow + title + blurb +
  tag pills, and a decorative "product shot" mockup peeking up from the bottom
  that animates on hover.
- Closing link: **See the projects behind this ->** -> `/work`

The four cards:

| Eyebrow        | Title              | Accent | Blurb | Tags | Mockup |
|----------------|--------------------|--------|-------|------|--------|
| Backend        | APIs & Services    | teal   | REST APIs, auth, and business logic built to last, mostly in Laravel and Go. | Laravel, Filament, Go, REST | Mock API window: GET/POST route rows + a `200 application/json` response row |
| Frontend       | Web Interfaces     | purple | Typed, responsive UIs with React and Next.js that feel quick and look sharp. | React, Next.js, TypeScript, Tailwind | Mock browser UI: logo dot, nav bars, accent button, hero bar, 3-col grid |
| Infra & DevOps | Ship & Run         | orange | Containerized deploys on self managed VPS with Docker, Traefik, and CI/CD. | Docker, Traefik, nginx, CI/CD | Dark terminal that **types `docker compose up -d` on hover** and streams service checkmarks (traefik, app, postgres, redis) |
| Data           | Databases & Storage| blue   | Schema design and data modeling across SQL and NoSQL, tuned for real load. | PostgreSQL, Redis, MongoDB, MinIO | Mini ERD: two tables (`users`, `orders`) connected by a relation line, PK columns marked with a filled dot |

Layout note: on wide screens the cards span an asymmetric 5-column grid
(backend col-span-2, frontend col-span-3, infra col-span-3, data col-span-2).

---

## 5. About page (`/about`)

- Meta description: `Denis Choirul Ramadhani, fullstack developer with 6+ years
  across backend, frontend, and self-managed infra.`

### Hero
- Avatar + heading `I'm Denis.`
- Intro: `A fullstack developer based in Klaten / Yogyakarta, Indonesia. I've
  spent 6+ years shipping real things, and I'm happiest owning a feature from
  database schema all the way to the deploy.`
- Status pills: `📍 Klaten / Yogyakarta`, `6+ years shipping`,
  `Backend · Frontend · Infra`, `Open to remote`

### Bio paragraph
> I'm strong on backend architecture with PHP and Laravel (REST APIs and
> Filament admin panels), and comfortable on modern frontends with React,
> Next.js, and TypeScript. I like owning the full delivery cycle: API design,
> database modeling, and containerized deployment on self-managed VPS infra with
> Docker, Traefik, and CI/CD.

### Experience (timeline, newest first)

**1. Fullstack Web Developer, Mediatechindo** (Full-time, Yogyakarta, Jun 2022 - Present)
- Ship production apps across ERP, HR, marketplace, and supply-chain domains, both backend and frontend.
- Design REST APIs in Laravel with standardized responses, auth, and error handling, including APIs for mobile apps.
- Backend lead on key projects: coding standards, PR reviews, database schema ownership.
- Own production infra on self-managed VPS with Docker, Compose, and Traefik (PostgreSQL, Redis, MinIO).
- Integrate payment gateways (Stripe, PayPal), Firebase, and real-time features over WebSockets.

**2. Fullstack Web Developer, Geek Garden Software House** (Full-time, Yogyakarta, Apr 2020 - Mar 2022)
- Built fullstack solutions with PHP (Laravel & CodeIgniter) across ERP, POS, and trading systems.
- Built REST API backends with Java Spring Boot for scalable client-server communication.
- Defined database and system-flow standards with system analysts.
- Juggled multiple concurrent projects and delivered on deadline.

**3. Web Developer (Intern), Techno Medicalogy** (Internship, Yogyakarta, Oct 2019 - Jan 2020)
- Built a web-based HR management system with Laravel and jQuery.
- Earned the highest internship score for performance.

**4. Web Development Lab Assistant, Universitas AMIKOM Yogyakarta** (Part-time, Yogyakarta, Feb 2019 - Jun 2019)
- Guided students through HTML, CSS, and JavaScript labs.
- Evaluated final projects and led a team of lab assistants.

### Skills (grouped)
- **Backend:** PHP, Laravel, Livewire, Filament, Go, Java / Spring Boot, REST API design, OOP
- **Frontend:** JavaScript (ES6+), TypeScript, React, Next.js, TanStack Query, Tailwind CSS, Bootstrap
- **Databases & Storage:** PostgreSQL, MySQL, MongoDB, Redis, MinIO
- **DevOps & Tools:** Docker, Docker Compose, Traefik, nginx, Linux (Ubuntu) VPS, CI/CD, Git

### Education
- **B.Tech, Informatics** - Universitas AMIKOM Yogyakarta (Jul 2020 - Aug 2022)
- **Associate's Degree, Informatics** - Universitas AMIKOM Yogyakarta (Sep 2017 - May 2020)

---

## 6. Work page (`/work`) and project case studies (`/work/[slug]`)

The work index lists projects as cards (category label, title, tagline, accent).
Each project has its own case-study page with: category eyebrow, title, a
metadata row (Role / Year / Stack pills), a placeholder hero visual, an
**Overview** paragraph, a **What I did** bullet list, and a **Next project**
link that cycles to the following project.

All 8 projects (the first 6 are `featured`):

### 1. Curva-S - Construction ERP (purple, 2026, Backend Lead) *featured*
- Stack: Laravel, PostgreSQL, REST API
- Tagline: An ERP-style platform that keeps big, segmented construction projects from drifting off the rails.
- Overview: Construction projects are messy: budgets, manpower, subcontractors, and warehouses all moving at once. Curva-S pulls it into one platform covering project and prospectus control, BoQ/RAB estimation, tendering, payroll, subcontractor and supplier management, and material warehouse tracking.
- What I did: Led backend and database design as the backend lead. / Owned the database schema for a deeply relational ERP domain. / Set coding standards and ran PR reviews for the team. / Built RESTful APIs with standardized responses, auth, and error handling.

### 2. Grobax - Supply Chain (teal, 2023, Backend & Infra) *featured*
- Stack: Laravel, Filament, Docker, Traefik, VPS
- Tagline: A supply-chain platform wiring suppliers, resellers, and end users into one flow.
- Overview: Grobax connects suppliers with end users and resellers, covering purchase orders, supply requests, warehouse and factory flow, delivery, and payment. The kind of system where the admin panel matters as much as the API.
- What I did: Built the backend API and a Filament admin panel clients run themselves. / Owned production infra on a self-managed VPS with Docker & Traefik. / Modeled the order-to-delivery lifecycle across multiple party types.

### 3. Mazaraat - Dairy Farm ERP (green, 2024, Fullstack) *featured*
- Stack: Go, Next.js, React
- Tagline: A full ERP for dairy & livestock ops, from barns to milk production to feed.
- Overview: Running a dairy farm means tracking a lot of living, moving things. Mazaraat handles livestock and barn management, milk production, health and vaccination records, weight tracking, and feed management, all in one place.
- What I did: Built the Go backend from the ground up. / Built the Next.js + React frontend. / Designed the domain model for livestock lifecycle and production data.

### 4. Syifa - Hospital HR (blue, 2022, Backend) *featured*
- Stack: Laravel, Filament, REST API
- Tagline: Hospital HR done right: leave, overtime, and payroll, with a mobile app riding on top.
- Overview: A hospital HR system handling leave, overtime, and payroll. The web side runs on Filament, while a mobile app talks to the same data through a clean REST API.
- What I did: Built the Laravel backend and Filament admin panel. / Exposed REST APIs consumed by the companion mobile app. / Implemented payroll and attendance logic with audit-friendly records.

### 5. Star Winner - EdTech (orange, 2023, Frontend) *featured*
- Stack: Next.js, React, TypeScript
- Tagline: A learning & assessment platform with a question bank, timed tests, and progress tracking.
- Overview: An EdTech platform for learning and assessment, with a question bank, timed tests, interactive practice, and student progress tracking. The frontend has to stay fast and fair under exam conditions.
- What I did: Developed the Next.js frontend end to end. / Built timed-test and interactive practice flows. / Wired up student progress tracking and result views.

### 6. Toko Racing - Marketplace (pink, 2022, Backend & Infra) *featured*
- Stack: Laravel, Filament, Docker, VPS
- Tagline: An automotive-parts marketplace browsable by model and manufacturer.
- Overview: An automotive-parts marketplace with a catalog organized by model and manufacturer, plus ordering, shipping, and payment. Finding the right part is the whole game, so the catalog structure had to be right.
- What I did: Built the Laravel API and Filament admin panel. / Designed the catalog model around vehicle model & manufacturer. / Managed the deployment infrastructure.

### 7. Paketur - Tour Marketplace (yellow, 2022, Backend)
- Stack: Laravel, REST API
- Tagline: A marketplace connecting tour agencies with travelers, payments included.
- Overview: Paketur connects tour agencies with travelers, supporting tour creation, booking, and in-app payment. A two-sided marketplace where the booking flow needs to feel effortless.
- What I did: Built the backend API powering the marketplace. / Implemented tour creation, booking, and in-app payment flows.

### 8. Event Racing - Event Management (purple, 2021, Fullstack)
- Stack: Laravel, React
- Tagline: Racing-event management done end to end: registrations, ticket sales, lap times, and reports.
- Overview: A fullstack app for managing racing events: rider registration and management, spectator ticket sales, lap-time records, and reporting. Race day is unforgiving, so the data has to be right in real time.
- What I did: Built the fullstack app with Laravel and React. / Implemented rider registration, ticketing, and lap-time records. / Built reporting for organizers.

---

## 7. Contact page (`/contact`)

- Heading: `Let's talk.`
- Intro: `Got a project, a role, or just want to nerd out about Laravel and
  Docker? My inbox is open, and I'm based in Klaten / Yogyakarta, Indonesia and
  open to remote.`
- Three contact cards (each with a colored top bar):
  - **Email** (teal): denis.choirul.r@gmail.com
  - **GitHub** (purple): denis-choirul (external)
  - **LinkedIn** (blue): denis-choirul-ramadhani (external)

---

## 8. Lab page (`/lab`)

- Heading: `Lab`
- Intro: `A spot for experiments, side projects, and things built just for the
  fun of it.`
- Current state: empty placeholder card. `Nothing here yet.` /
  `I'm tinkering on a few things, and they'll show up here soon. In the
  meantime, the production work is over on the work page.`

## 9. Notes page (`/notes`)

- Heading: `Notes`
- Meta description: `Notes and write-ups on building software: backend,
  frontend, and the infra in between.`
- Current state: empty placeholder (no posts yet).

---

## 10. Design system (for visual parity, optional to reinterpret)

**Palette: Rosé Pine.** Light theme is "Dawn", dark theme is "Moon/Base".
Accents are intentionally pastel in **both** light and dark modes so dark text
stays readable on accent-filled cards in either theme.

### Light (Dawn)
| Token | Value |
|-------|-------|
| bg / bg-soft | `#faf4ed` / `#fffaf3` |
| ink (headings) | `#575279` (plum) |
| ink-soft (links/hover) | `#907aa9` (iris) |
| text / text-muted | `#575279` / `#797593` |
| card | `#fffaf3` |

### Dark (Moon)
| Token | Value |
|-------|-------|
| bg / bg-soft | `#191724` / `#1f1d2e` |
| ink / ink-soft | `#ebbcba` (rose) / `#f2c1c0` |
| text / text-muted | `#e0def4` / `#908caa` |
| card | `#26233a` |

### Accents (shared across themes)
| Name | Value | Source |
|------|-------|--------|
| purple | `#c4a7e7` | iris |
| teal | `#9ccfd8` | foam |
| orange | `#f6c177` | gold |
| blue | `#569fbb` | pine, lightened |
| pink | `#ebbcba` | rose |
| green | `#a6c9b0` | soft sage |
| yellow | `#ead8a6` | pale gold |

### Typography
- Display / headings: **Space Grotesk** (variable, weights 300-700), tight
  letter-spacing (`-0.025em`).
- Body: **Inter**.

### Other tokens
- Card border radius: `20px` (`--radius-card`).
- Card hover: lift up ~4px + soft drop shadow.
- Reveal-on-scroll animations throughout; all motion respects
  `prefers-reduced-motion` (animations reset to static, the terminal typing
  jumps straight to its final state).

---

## 11. Tone and voice guide

- First person, conversational, lightly playful. Short punchy sentences mixed
  with one longer setup sentence per section.
- Lead with outcomes and ownership ("owned the database schema", "built from the
  ground up"), not buzzwords.
- Each project overview opens with a relatable problem statement, then says what
  the product does.
- Backend-leaning fullstack identity: the running theme is "end to end, from API
  / database schema to deploy."
- Never use em dashes or en dashes (see rule at top).
