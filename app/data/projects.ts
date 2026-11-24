import type { Screenshot } from "@/app/data/portfolio";

export type Accent =
  | "purple"
  | "teal"
  | "orange"
  | "blue"
  | "pink"
  | "green"
  | "yellow";

export type Project = {
  slug: string;
  title: string;
  /** small uppercase label shown on the card */
  category: string;
  accent: Accent;
  year: string;
  role: string;
  /** one-liner for cards */
  tagline: string;
  /** what it is, in one short line (~60 chars), shown under the Home card */
  summary: string;
  tech: string[];
  /** case-study body */
  overview: string;
  contributions: string[];
  featured?: boolean;
  /** Real screenshot under /public used as the card cover. Without one, the
   * card falls back to the colored placeholder cover. */
  cover?: string;
  /**
   * Designed card thumbnail, 16:10 (e.g. 1600x1000), under /public. Used on
   * the Home work cards; until it exists the card shows `cover` instead.
   */
  thumbnail?: string;
  /** Screens shown on the case study page, in order. */
  gallery?: Screenshot[];
  /** Live site, if public */
  url?: string;
  /** Listed under "Selected Projects" on the CV when present. */
  resume?: {
    /** e.g. "Construction Project Management Platform" */
    subtitle: string;
    summary: string;
  };
};

export const projects: Project[] = [
  {
    slug: "zelio",
    cover: "/portfolio/zelio/home.png",
    thumbnail: "/work/zelio.png",
    url: "https://zelio.ozonedigiverse.com/",
    title: "Zelio",
    category: "Image & PDF Toolkit",
    accent: "teal",
    year: "2026",
    role: "Solo: design, engineering & SEO",
    tagline:
      "40+ image and PDF tools that run entirely in the browser. Your files never leave your device.",
    summary: "40+ tools to compress photos, remove backgrounds, and sign PDFs",
    tech: ["Next.js", "TypeScript", "WebGPU", "WebAssembly"],
    overview:
      "Everyday admin tasks like shrinking a photo for a job application or merging scanned PDFs usually mean uploading ID cards to unknown servers. Zelio moves all of the processing onto the user's device: images, PDFs, and even AI background removal run client-side with WebGPU and WebAssembly, so there is no upload, no account, and no watermark.",
    contributions: [
      "Designed and built the whole product solo, from UI to SEO.",
      "On-device AI background removal: an ONNX model on WebGPU with a WASM fallback, running in a self-healing Web Worker.",
      "Client-side PDF pipeline (merge, split, compress, sign, convert) with pdf-lib, pdf.js, and WebAssembly.",
      "One prerendered, bilingual landing page per search intent, so each of the 40+ tools can rank on its own.",
    ],
    featured: true,
    resume: {
      subtitle: "Image & PDF Toolkit",
      summary:
        "Designed and built solo a toolkit of 40+ image and PDF tools that run entirely in the browser, with no upload and no account: AI background removal with an ONNX model on WebGPU (WASM fallback) in a self-healing Web Worker, and a client-side PDF pipeline (merge, split, compress, sign, convert). One prerendered, bilingual landing page per search intent so each tool can rank on its own.",
    },
    gallery: [
      {
        src: "/work/zelio/remove-background.jpg",
        caption: "AI background removal with a before/after slider. The model runs on the device, nothing is uploaded.",
      },
      {
        src: "/work/zelio/compress.jpg",
        caption: "Batch compression: three photos, about 85% smaller each, downloaded one by one or as a ZIP.",
      },
      {
        src: "/work/zelio/qr-code.jpg",
        caption: "QR code generator with ready-made looks, colour contrast checks, and PNG, SVG, or JPG export.",
      },
      {
        src: "/work/zelio/tools.jpg",
        caption: "Popular tasks up front: passport photos, 200 KB uploads, JPG to PDF, signatures.",
      },
      { src: "/work/zelio/mobile-home.jpg", caption: "Home", device: "mobile" },
      { src: "/work/zelio/mobile-remove-background.jpg", caption: "Background removal samples", device: "mobile" },
      { src: "/work/zelio/mobile-compress.jpg", caption: "Compression presets", device: "mobile" },
    ]
  },
  {
    slug: "effima",
    cover: "/portfolio/effima/dashboard.png",
    thumbnail: "/work/effima.png",
    title: "Effima",
    category: "HR Management System",
    accent: "blue",
    year: "2026",
    role: "Fullstack Developer",
    tagline:
      "One HR platform for the whole employee lifecycle: hiring, attendance, approvals, payroll, and training.",
    summary: "Attendance, payroll, approvals, and hiring for HR teams",
    tech: ["Laravel", "Filament", "Livewire", "REST API"],
    overview:
      "The client ran HR across spreadsheets, chat approvals, and separate tools per branch. Effima brings it into a single admin platform: organization structure, recruitment, attendance, leave and overtime with approval flows, payroll, and a built-in LMS, scoped per company and branch.",
    contributions: [
      "Multi-level approval workflows for leave, overtime, and assignments, with real-time notifications over WebSockets.",
      "Payroll engine covering salary components, allowances, deductions, overtime, and statutory items (BPJS, PPh 21).",
      "GPS-based attendance through a REST API consumed by the mobile app.",
      "Granular roles and permissions per company and branch, with a company switcher for group-level admins.",
    ],
    featured: true,
    resume: {
      subtitle: "HR Management System",
      summary:
        "Built features across an HR platform covering the employee lifecycle: multi-level approval workflows for leave, overtime, and assignments with real-time WebSocket notifications, a payroll engine (salary components, allowances, deductions, overtime, BPJS, PPh 21), GPS-based attendance through a REST API for the mobile app, and granular roles and permissions per company and branch.",
    },
    gallery: [
      {
        src: "/work/effima/dashboard.jpg",
        caption: "HR dashboard: headcount, open applicants, payroll total, pending requests, and attendance trends.",
      },
      {
        src: "/work/effima/attendance.jpg",
        caption: "Attendance records per employee for the period: present, late, leave, absent, and total hours.",
      },
      {
        src: "/work/effima/organization.jpg",
        caption: "Organization chart built from departments and positions, with headcount per unit.",
      },
      {
        src: "/work/effima/approval.jpg",
        caption: "An approver reviews a leave request, with the requester's details and approval history.",
      },
      {
        src: "/work/effima/payroll.jpg",
        caption: "Payroll per employee: gross, deductions, and net pay, with a downloadable slip.",
      },
      {
        src: "/work/effima/lms.jpg",
        caption: "Built-in LMS: training courses with participants, schedules, and publish status.",
      },
      {
        src: "/work/effima/candidate.jpg",
        caption: "Candidate portal: profile completeness, next recruitment step, and open vacancies.",
      },
      { src: "/work/effima/mobile-dashboard.jpg", caption: "Dashboard", device: "mobile" },
      { src: "/work/effima/mobile-approval.jpg", caption: "Request approval", device: "mobile" },
      { src: "/work/effima/mobile-candidate.jpg", caption: "Candidate portal", device: "mobile" },
    ],
  },
  {
    slug: "bayarinaja",
    thumbnail: "/work/bayarinaja.png",
    title: "Bayarinaja",
    category: "Point of Sale for F&B",
    accent: "green",
    year: "2026",
    role: "Fullstack Developer (web + APIs), team project",
    tagline:
      "A web back office for cafes and restaurants with many outlets, fed by an Android cashier app that keeps selling offline.",
    summary: "Back office for F&B outlets: sales, stock, menus, and reports",
    tech: ["Bun", "TypeScript", "Elysia", "Prisma", "PostgreSQL", "TanStack Start", "React"],
    overview:
      "Small F&B owners juggle a cashier device, a notebook for stock, and spreadsheets for sales. Bayarinaja gives them one web back office for every outlet: menus and prices per outlet, stock and raw materials, staff, transactions, and sales reports. Sales come in from Android phones running the cashier app (built in Flutter by a teammate), which keeps selling offline and syncs when it is back online. I built the web apps and every API behind them, including the one the cashier app talks to.",
    contributions: [
      "Built the owner back office and the internal console in React with TanStack Start, on typed Eden clients generated from the APIs.",
      "Built three Elysia APIs on Bun (back office, console, and the cashier app's REST API) on one shared business-rule layer.",
      "Offline-safe sync for the cashier app: every change is idempotent, and money and stock live in append-only ledgers.",
      "Strict multi-tenant isolation: every query is scoped to the organization and outlet on the server, with Prisma and PostgreSQL.",
      "Sales, payment, and product reports per outlet, cashier, and period, with Excel export.",
    ],
    featured: true,
    resume: {
      subtitle: "Multi-outlet Point of Sale for F&B",
      summary:
        "Built the web back office, the internal console, and all three APIs for a multi-tenant POS SaaS used by cafes and restaurants: menus and prices per outlet, stock and raw materials, staff, transactions, and sales reports. TypeScript monorepo on Bun with Elysia APIs on one shared business-rule layer, Prisma and PostgreSQL with strict tenant isolation, and offline-safe idempotent sync for the Flutter cashier app.",
    },
    gallery: [
      {
        src: "/work/bayarinaja/dashboard.jpg",
        caption: "Owner dashboard: today's sales, money received per payment method, and best sellers across outlets.",
      },
      {
        src: "/work/bayarinaja/reports.jpg",
        caption: "Sales report for any period, by day, with refunds, discounts, and net sales.",
      },
      {
        src: "/work/bayarinaja/transactions.jpg",
        caption: "Every transaction from every outlet's cashier phones, filterable by outlet, cashier, and payment.",
      },
      {
        src: "/work/bayarinaja/transaction.jpg",
        caption: "One transaction: items, QRIS payment, refunds, and a digital receipt link.",
      },
      {
        src: "/work/bayarinaja/products.jpg",
        caption: "Menu with categories, variants, and add-ons, priced per outlet.",
      },
      {
        src: "/work/bayarinaja/stock.jpg",
        caption: "Stock per outlet, with stock in and stock out right from the list.",
      },
      {
        src: "/work/bayarinaja/materials.jpg",
        caption: "Raw materials per outlet: stock in, stock out, and a full history of every change.",
      },
      {
        src: "/work/bayarinaja/cashier-app.jpg",
        caption: "Outlet setup: download the cashier app, pair a phone, and start selling.",
      },
      { src: "/work/bayarinaja/mobile-catalog.jpg", caption: "Cashier catalog", device: "mobile" },
      { src: "/work/bayarinaja/mobile-variants.jpg", caption: "Variants and add-ons", device: "mobile" },
      { src: "/work/bayarinaja/mobile-cart.jpg", caption: "Cart with discount", device: "mobile" },
      { src: "/work/bayarinaja/mobile-qris.jpg", caption: "QRIS payment", device: "mobile" },
      { src: "/work/bayarinaja/mobile-split-bill.jpg", caption: "Split bill", device: "mobile" },
    ],
  },
  {
    slug: "curva-s",
    cover: "/portfolio/curva-s/dashboard.png",
    thumbnail: "/work/curva-s.png",
    title: "Curva-S",
    category: "Construction ERP",
    accent: "purple",
    year: "2023",
    role: "Backend Lead",
    tagline:
      "An ERP-style platform that keeps big, segmented construction projects from drifting off the rails.",
    summary: "Run construction projects from tender to billing on one S-curve",
    tech: ["Laravel", "PostgreSQL", "Sanctum", "Docker", "REST API"],
    overview:
      "Construction projects are messy: budgets, manpower, subcontractors, and warehouses all moving at once. Curva-S pulls it into one platform covering project and prospectus control, BoQ/RAB estimation, tendering, payroll, subcontractor and supplier management, and material warehouse tracking.",
    contributions: [
      "Led backend and database design as the backend lead.",
      "Owned the database schema for a deeply relational ERP domain.",
      "Set coding standards and ran PR reviews for the team.",
      "Built RESTful APIs with standardized responses, auth, and error handling.",
    ],
    featured: true,
    resume: {
      subtitle: "Construction Project Management Platform",
      summary:
        "Led backend and database design for an ERP-style platform managing segmented construction projects: project and prospectus control, BoQ/RAB estimation, tendering, manpower payroll, subcontractor and supplier management, and material warehouse tracking. Set coding standards, ran PR reviews, and owned the database schema as backend lead.",
    },
    gallery: [
      {
        src: "/work/curva-s/dashboard.jpg",
        caption: "Company dashboard: active, delayed, and completed projects with planned vs actual progress across the portfolio.",
      },
      {
        src: "/work/curva-s/project-dashboard.jpg",
        caption: "Project S-curve: original plan, current plan, and actual progress, with variance and an On Track / Delayed status.",
      },
      {
        src: "/work/curva-s/boq.jpg",
        caption: "Bill of Quantities as a tree of work items, with budget (RAB), execution budget (CCO), and actual side by side.",
      },
      {
        src: "/work/curva-s/purchase-orders.jpg",
        caption: "Purchase orders per project and vendor, built from purchase requests and approved quantities.",
      },
      {
        src: "/work/curva-s/approvals.jpg",
        caption: "One approval inbox for purchase, payment, cost, leave, overtime, and stock requests.",
      },
      {
        src: "/work/curva-s/delivery-orders.jpg",
        caption: "Delivery orders moving stock between warehouses and project sites.",
      },
      {
        src: "/work/curva-s/project-monitoring.jpg",
        caption: "Project monitoring: work items by section with schedule, owner, and progress.",
      },
      { src: "/portfolio/curva-s/mobile-home.png", caption: "Field app home", device: "mobile" },
      { src: "/portfolio/curva-s/mobile-attendance.png", caption: "Attendance per workplace", device: "mobile" },
    ],
  },
  {
    slug: "paketur",
    cover: "/portfolio/paketur/home.png",
    title: "Paketur",
    category: "Tour Marketplace",
    accent: "yellow",
    year: "2025",
    role: "Backend",
    tagline:
      "A marketplace connecting tour agencies with travelers, payments included.",
    summary: "Marketplace for booking tours with local agencies",
    tech: ["Laravel", "REST API"],
    overview:
      "Paketur connects tour agencies with travelers, supporting tour creation, booking, and in-app payment. A two-sided marketplace where the booking flow needs to feel effortless.",
    contributions: [
      "Built the backend API powering the marketplace.",
      "Implemented tour creation, booking, and in-app payment flows.",
    ],
  },
  {
    slug: "grobax",
    title: "Grobax",
    category: "Supply Chain",
    accent: "teal",
    year: "2023",
    role: "Backend & Infra",
    tagline:
      "A supply-chain platform wiring suppliers, resellers, and end users into one flow.",
    summary: "Supply chain platform linking suppliers and resellers",
    tech: ["Laravel", "Filament", "Docker", "Traefik", "VPS"],
    overview:
      "Grobax connects suppliers with end users and resellers, covering purchase orders, supply requests, warehouse and factory flow, delivery, and payment. The kind of system where the admin panel matters as much as the API.",
    contributions: [
      "Built the backend API and a Filament admin panel clients run themselves.",
      "Owned production infra on a self-managed VPS with Docker & Traefik.",
      "Modeled the order-to-delivery lifecycle across multiple party types.",
    ],
    featured: true,
    resume: {
      subtitle: "Supply Chain Platform",
      summary:
        "Built the backend API and Filament admin panel for a platform connecting suppliers with end users and resellers, covering purchase orders, supply requests, warehouse and factory flow, delivery, and payment. Owned production infrastructure with Docker and Traefik on a self-managed VPS.",
    },
  },
  {
    slug: "mazaraat",
    title: "Mazaraat",
    category: "Dairy Farm ERP",
    accent: "green",
    year: "2024",
    role: "Fullstack",
    tagline:
      "A full ERP for dairy & livestock ops, from barns to milk production to feed.",
    summary: "ERP for dairy farms, from barn to milk production",
    tech: ["Go", "Next.js", "React"],
    overview:
      "Running a dairy farm means tracking a lot of living, moving things. Mazaraat handles livestock and barn management, milk production, health and vaccination records, weight tracking, and feed management, all in one place.",
    contributions: [
      "Built the Go backend from the ground up.",
      "Built the Next.js + React frontend.",
      "Designed the domain model for livestock lifecycle and production data.",
    ],
    featured: true,
    resume: {
      subtitle: "Dairy Farm ERP",
      summary:
        "Built a fullstack ERP for dairy and livestock operations: livestock and barn management, milk production, health and vaccination records, weight tracking, and feed management. Developed the Go backend and the Next.js and React frontend.",
    },
  },
  {
    slug: "syifa",
    title: "Syifa",
    category: "Hospital HR",
    accent: "blue",
    year: "2022",
    role: "Backend",
    tagline:
      "Hospital HR done right: leave, overtime, and payroll, with a mobile app riding on top.",
    summary: "Hospital HR for leave, overtime, and payroll",
    tech: ["Laravel", "Filament", "REST API"],
    overview:
      "A hospital HR system handling leave, overtime, and payroll. The web side runs on Filament, while a mobile app talks to the same data through a clean REST API.",
    contributions: [
      "Built the Laravel backend and Filament admin panel.",
      "Exposed REST APIs consumed by the companion mobile app.",
      "Implemented payroll and attendance logic with audit-friendly records.",
    ],
    featured: true,
    resume: {
      subtitle: "Hospital HR System",
      summary:
        "Built the Laravel backend and Filament admin panel for a hospital HR system handling leave, overtime, and payroll, exposing REST APIs consumed by the mobile app.",
    },
  },
  {
    slug: "star-winner",
    title: "Star Winner",
    category: "EdTech",
    accent: "orange",
    year: "2023",
    role: "Frontend",
    tagline:
      "A learning & assessment platform with a question bank, timed tests, and progress tracking.",
    summary: "Learning platform with question banks and timed tests",
    tech: ["Next.js", "React", "TypeScript"],
    overview:
      "An EdTech platform for learning and assessment, with a question bank, timed tests, interactive practice, and student progress tracking. The frontend has to stay fast and fair under exam conditions.",
    contributions: [
      "Developed the Next.js frontend end to end.",
      "Built timed-test and interactive practice flows.",
      "Wired up student progress tracking and result views.",
    ],
    featured: true,
  },
  {
    slug: "toko-racing",
    thumbnail: "/work/toko-racing.png",
    title: "Toko Racing",
    category: "Marketplace",
    accent: "pink",
    year: "2022",
    role: "Backend & Infra",
    tagline:
      "An automotive-parts marketplace browsable by model and manufacturer.",
    summary: "Auto parts marketplace: one cart, many sellers, one payment",
    tech: ["Laravel", "Filament", "Docker", "VPS"],
    overview:
      "An automotive-parts marketplace with a catalog organized by model and manufacturer, plus ordering, shipping, and payment. Finding the right part is the whole game, so the catalog structure had to be right.",
    contributions: [
      "Built the Laravel API and Filament admin panel.",
      "Designed the catalog model around vehicle model & manufacturer.",
      "Checkout that splits a multi-store cart into one order and one courier shipment per store, with a single Xendit invoice for the whole cart.",
      "Xendit and Biteship webhooks that move payments and orders through their statuses and email the buyer; the seller wallet is credited when the buyer confirms.",
      "Two Filament panels (admin and seller), including seller KYC verification.",
      "Managed the deployment infrastructure.",
    ],
    featured: true,
    gallery: [
      {
        src: "/work/toko-racing/checkout.jpg",
        caption: "Checkout flow: a cart with items from several stores becomes one payment, plus one order and one shipment per store.",
      },
      {
        src: "/work/toko-racing/lifecycle.jpg",
        caption: "Payment and order status tracks driven by Xendit and Biteship webhooks, ending in the seller wallet credit.",
      },
    ],
    resume: {
      subtitle: "Automotive Marketplace",
      summary:
        "Built the Laravel API and Filament admin panel for an automotive-parts marketplace with catalog by model and manufacturer, ordering, shipping, and payment, and managed the deployment infrastructure.",
    },
  },
  {
    slug: "event-racing",
    title: "Event Racing",
    category: "Event Management",
    accent: "purple",
    year: "2021",
    role: "Fullstack",
    tagline:
      "Racing-event management done end to end: registrations, ticket sales, lap times, and reports.",
    summary: "Racing events, from rider sign-up to lap times",
    tech: ["Laravel", "React"],
    overview:
      "A fullstack app for managing racing events: rider registration and management, spectator ticket sales, lap-time records, and reporting. Race day is unforgiving, so the data has to be right in real time.",
    contributions: [
      "Built the fullstack app with Laravel and React.",
      "Implemented rider registration, ticketing, and lap-time records.",
      "Built reporting for organizers.",
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export const accentVar: Record<Accent, string> = {
  purple: "var(--accent-purple)",
  teal: "var(--accent-teal)",
  orange: "var(--accent-orange)",
  blue: "var(--accent-blue)",
  pink: "var(--accent-pink)",
  green: "var(--accent-green)",
  yellow: "var(--accent-yellow)",
};
