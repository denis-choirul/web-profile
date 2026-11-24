import type { Accent } from "@/app/data/projects";

export type Screenshot = {
  /** path under /public, e.g. "/portfolio/zelio/home.png" */
  src: string;
  caption: string;
  /** phone screenshots are laid out side by side in a narrow frame */
  device?: "desktop" | "mobile";
};

/**
 * A case study for the printable PDF portfolio (/portfolio). Richer than a
 * Project card: problem, approach, and highlights, laid out one A4 page each.
 */
export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  accent: Accent;
  year: string;
  role: string;
  status?: string;
  url?: string;
  tagline: string;
  problem: string;
  solution: string;
  /** headline numbers shown as a stat row */
  stats: { value: string; label: string }[];
  highlights: { title: string; body: string }[];
  /** shorter extra points, shown on the screens page next to mobile shots */
  moreHighlights?: { title: string; body: string }[];
  tech: string[];
  screenshots: Screenshot[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "zelio",
    title: "Zelio",
    category: "Privacy-first Web App",
    accent: "teal",
    year: "2026",
    role: "Solo: design, engineering & SEO",
    status: "Live, actively developed",
    url: "https://zelio.ozonedigiverse.com/",
    tagline:
      "40+ image and PDF tools that run entirely in the browser. Your files never leave your device.",
    problem:
      "Everyday admin tasks like shrinking a photo to 200KB for a job application, cutting out a background, or merging scanned PDFs usually mean uploading ID cards and signatures to unknown servers, often behind sign-up walls and watermarks.",
    solution:
      "Zelio moves all of the processing onto the user's device. Images, PDFs, and even AI background removal run client-side with WebGPU and WebAssembly, so there is no upload, no account, no watermark, and no per-file server cost.",
    stats: [
      { value: "40+", label: "tools, each with its own landing page" },
      { value: "0", label: "bytes uploaded: processing is on-device" },
      { value: "2", label: "languages (ID / EN)" },
    ],
    highlights: [
      {
        title: "On-device AI background removal",
        body: "Runs a BiRefNet-lite ONNX model on WebGPU (fp16), with automatic fallback to a WASM model when WebGPU isn't available. Inference lives in a Web Worker that restarts itself on GPU failure.",
      },
      {
        title: "Client-side PDF pipeline",
        body: "Merge, split, compress, reorder, rotate, sign, and convert PDFs in the browser with pdf-lib, pdf.js, and WebAssembly, with JSZip for batch downloads.",
      },
      {
        title: "Search-intent SEO architecture",
        body: 'One prerendered landing page per intent ("compress photo to 200KB", "3x4 passport photo", "watermark ID card"), bilingual with hreflang, so each tool can rank on its own.',
      },
      {
        title: "Fast and installable",
        body: "Static prerendering on Vercel's edge, an installable PWA, and OffscreenCanvas image processing that keeps the UI responsive.",
      },
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "WebGPU",
      "WebAssembly",
      "ONNX Runtime",
      "pdf-lib",
      "pdf.js",
      "Vercel",
    ],
    screenshots: [
      {
        src: "/portfolio/zelio/home.png",
        caption:
          "Landing page: the privacy promise up front (no sign-up, no watermark, no upload).",
      },
      {
        src: "/portfolio/zelio/remove-background.png",
        caption:
          "AI background removal with a before/after slider. The model runs on-device, and the banner flags when it falls back to CPU (WASM).",
      },
      {
        src: "/portfolio/zelio/all-tools.png",
        caption:
          "Tool directory: image and PDF tools, each linking to its own SEO landing page.",
      },
    ],
  },
  {
    slug: "effima",
    title: "Effima",
    category: "HR Management System",
    accent: "blue",
    year: "2026",
    role: "Fullstack Developer, team project",
    status: "In production with the client",
    tagline:
      "One HR platform for the whole employee lifecycle: hiring, attendance, approvals, payroll, and training.",
    problem:
      "The client ran HR across spreadsheets, chat approvals, and separate tools per branch. Leave and overtime requests got lost, payroll was recalculated by hand every month, and nobody had one view of headcount across companies.",
    solution:
      "Effima brings it into a single admin platform on Laravel and Filament: organization structure, recruitment, attendance, leave and overtime with approval flows, payroll, and a built-in LMS for training and competencies, scoped per company and branch.",
    stats: [
      { value: "7", label: "integrated modules, from hiring to training" },
      { value: "5", label: "request types with approval workflows" },
      { value: "Live", label: "in daily use by the client's HR team" },
    ],
    highlights: [
      {
        title: "Multi-level approval workflow",
        body: "Leave, permission, overtime, assignment, and status-change requests route from supervisor to HR, with real-time notifications over WebSockets (Laravel Echo).",
      },
      {
        title: "Payroll engine",
        body: "Monthly payroll calculated from salary components, allowances, deductions, overtime, and statutory items (BPJS, PPh 21), replacing manual spreadsheets.",
      },
      {
        title: "Geolocation attendance",
        body: "GPS-based check-in through a REST API consumed by the mobile app, feeding attendance trends and late/absent reports on the dashboard.",
      },
      {
        title: "Roles & multi-company access",
        body: "Granular roles and permissions per company and branch, with a company switcher so group-level admins see exactly the data they're allowed to.",
      },
    ],
    tech: ["Laravel", "Filament", "Livewire", "Laravel Echo", "REST API"],
    screenshots: [
      {
        src: "/portfolio/effima/dashboard.png",
        caption:
          "HR dashboard: headcount, applicants, payroll, pending requests, attendance trend, and department breakdown (demo data).",
      },
    ],
  },
  {
    slug: "bayarinaja",
    title: "Bayarinaja",
    category: "Point of Sale for F&B",
    accent: "green",
    year: "2026",
    role: "Fullstack Developer (web + APIs), team project",
    tagline:
      "One web back office for every outlet of a cafe or restaurant, fed by Android cashier phones that keep selling offline.",
    problem:
      "Small F&B owners with more than one outlet juggle a cashier device per outlet, a notebook for stock, and spreadsheets for sales. Menus and prices drift between outlets, and the owner only sees the day's numbers after closing.",
    solution:
      "Bayarinaja is a multi-tenant POS SaaS. Owners run every outlet from one web back office: menus and prices per outlet, stock and raw materials, staff and cashier phones, transactions, and sales reports. Cashier phones (a Flutter app built by a teammate) sell offline and sync through an API I built. I built both web apps and all three APIs.",
    stats: [
      { value: "3", label: "APIs on one shared business-rule layer" },
      { value: "2", label: "web apps: owner back office and internal console" },
      { value: "Offline", label: "cashier sales sync later, with no duplicates" },
    ],
    highlights: [
      {
        title: "One rule layer, three APIs",
        body: "Elysia APIs on Bun for the back office, the internal console, and the cashier app are thin adapters over one application package, so web, console, and phone obey the same business rules.",
      },
      {
        title: "Offline-safe sync",
        body: "Every change from a phone can be resent without creating duplicates, and money and stock are append-only ledgers, so a cashier that was offline all day syncs cleanly.",
      },
      {
        title: "Strict tenant isolation",
        body: "Every query is scoped to the organization and outlet by a scoped Prisma client, and composite foreign keys keep references inside one tenant. Authorization always comes from the server.",
      },
      {
        title: "Typed end to end",
        body: "The React back office (TanStack Start and Query) calls the APIs through Eden clients typed from the Elysia routes, with no hand-written API layer to drift.",
      },
    ],
    moreHighlights: [
      {
        title: "Reports per outlet",
        body: "Sales, payments, and products by outlet, cashier, and period, with Excel export.",
      },
      {
        title: "Background jobs",
        body: "An outbox worker on BullMQ and Redis; the database stays the source of truth.",
      },
    ],
    tech: ["Bun", "TypeScript", "Elysia", "Prisma", "PostgreSQL", "TanStack Start", "React", "BullMQ", "Turborepo"],
    screenshots: [
      {
        src: "/work/bayarinaja/dashboard.jpg",
        caption:
          "Owner dashboard: today's sales, money received per payment method, and best sellers across outlets (demo data).",
      },
      {
        src: "/work/bayarinaja/reports.jpg",
        caption: "Sales report for any period, by day, with refunds, discounts, and net sales.",
      },
      {
        src: "/work/bayarinaja/transaction.jpg",
        caption: "One transaction: items, QRIS payment, refunds, and a digital receipt link.",
      },
      { src: "/work/bayarinaja/mobile-catalog.jpg", caption: "Cashier app catalog", device: "mobile" },
      { src: "/work/bayarinaja/mobile-qris.jpg", caption: "QRIS payment", device: "mobile" },
    ],
  },
  {
    slug: "curva-s",
    title: "Curva-S",
    category: "Construction ERP",
    accent: "purple",
    year: "2026",
    role: "Backend Lead, team of 7+",
    status: "Completed",
    tagline:
      "An ERP for construction companies, from the first prospect to the final invoice, tracked against the S-curve.",
    problem:
      "A construction project passes through many hands: tenders, BoQ budgets, purchasing, warehouses, field crews, and billing. Spread across spreadsheets and separate tools, the planned-vs-actual S-curve that every Indonesian project is judged by gets rebuilt by hand, so overruns and delays surface late.",
    solution:
      "Curva-S runs the whole project life on one Laravel API: prospect pipeline, BoQ budgeting (RAB → limit budget → CCO → actual), procurement, inventory and logistics, field tasks, HR, billing, and finance. A company portal, a project portal, and a mobile app for field staff all share it.",
    stats: [
      { value: "3", label: "client apps served by one REST API" },
      { value: "25", label: "API domains, ~160 models, ~230 migrations" },
      { value: "7+", label: "modules sharing one approval engine" },
    ],
    highlights: [
      {
        title: "BoQ weight engine",
        body: "Weights flow down a Bill of Quantities tree in proportion to value. Largest-remainder rounding at 4 decimals keeps siblings summing exactly to their parent and roots to 100%.",
      },
      {
        title: "S-curve calculation",
        body: "Original plan spread over each project's own working days, actual from QC-passed tasks, and a current plan re-weighted by the CCO budget. The variance drives On Track / Attention / Delayed.",
      },
      {
        title: "Three apps, one API",
        body: "Separate Sanctum guards for web and mobile with access and refresh tokens. Company and project workspaces, with project permissions resolved from the user's node in the project hierarchy.",
      },
      {
        title: "Pluggable approval engine",
        body: "One configurable workflow (groups, steps, approvers) serves purchase, payment, cost, leave, overtime, and stock modules. Each runs its own follow-up through a handler registry once approved.",
      },
    ],
    moreHighlights: [
      {
        title: "Field-ready mobile backend",
        body: "Idempotency keys make retried writes on bad connections safe, and the warehouse scope is resolved on the server, so the client can't spoof it.",
      },
      {
        title: "Budget cycle & contract changes",
        body: "Limit budget auto-fills CCO from RAB, procurement feeds actuals back into the BoQ, and contract changes become Side Instruction child projects.",
      },
      {
        title: "Strict layering",
        body: "Controller → Service → Repository interface → Model, one response envelope for every endpoint, and multi-company scoping per request header.",
      },
      {
        title: "Delivery pipeline",
        body: "Docker image (nginx + php-fpm), Bitbucket Pipelines deploys to staging, Jira tickets move from PR titles, with PHPUnit and Pint in CI.",
      },
    ],
    tech: [
      "Laravel",
      "PostgreSQL",
      "Sanctum",
      "Docker",
      "Bitbucket Pipelines",
      "PHPUnit",
      "REST API",
    ],
    screenshots: [
      {
        src: "/portfolio/curva-s/dashboard.png",
        caption:
          "Company dashboard: project summary and portfolio progress (planned, actual, variance, status) across every project in the company.",
      },
      {
        src: "/portfolio/curva-s/prospect-pipeline.png",
        caption:
          "Prospect pipeline: tenders move from identify to qualify, tender preparation, bid submit, and evaluation. A won prospect becomes a project.",
      },
      {
        src: "/portfolio/curva-s/mobile-home.png",
        caption: "Mobile home: check-in and modules by role.",
        device: "mobile",
      },
      {
        src: "/portfolio/curva-s/mobile-attendance.png",
        caption: "Attendance per workplace (office, warehouse).",
        device: "mobile",
      },
    ],
  },
  {
    slug: "paketur",
    title: "Paketur",
    category: "Tour Marketplace",
    accent: "yellow",
    year: "2025",
    role: "Backend Developer, remote",
    status: "Live",
    tagline:
      "A two-sided marketplace where tour agencies publish trips and travelers search, book, and pay in-app.",
    problem:
      "Small tour agencies sell trips through chat and social media. Seats, bookings, and payment confirmations are tracked by hand, and travelers have no simple way to compare trips and book with confidence.",
    solution:
      "Paketur gives agencies tools to publish tour packages with schedules, pricing, and quotas, and gives travelers one place to search, book, and pay. I built the Laravel REST API behind both sides, from listing to payment.",
    stats: [
      { value: "2", label: "sides served: tour agencies and travelers" },
      {
        value: "4",
        label: "core flows: listing, booking, payment, agency tools",
      },
      { value: "Live", label: "in production, serving travelers" },
    ],
    highlights: [
      {
        title: "Booking & quota management",
        body: "Bookings are tied to departure dates with participant quotas, so a trip can't be oversold. Each booking moves through clear statuses from pending to paid to completed.",
      },
      {
        title: "In-app payment & webhooks",
        body: "Payment through the Pivot payment gateway, with webhook callbacks that verify and update payment and booking status, so a booking is confirmed only once the payment actually settles.",
      },
      {
        title: "Agency API",
        body: "Endpoints for agencies to create and manage tour packages: itinerary, pricing, schedules, and quotas, plus the bookings coming in for each trip.",
      },
      {
        title: "Search & listing",
        body: "Traveler-facing listing with search and filters by destination, category, date, and price, on top of a PostgreSQL catalog of trips and schedules.",
      },
    ],
    tech: ["Laravel", "PostgreSQL", "REST API", "Pivot Payment"],
    screenshots: [
      {
        src: "/portfolio/paketur/home.png",
        caption:
          "Traveler landing page: destination-led hero with trip search, powered by the listing API.",
      },
    ],
  },
];
