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
  tech: string[];
  /** case-study body */
  overview: string;
  contributions: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "curva-s",
    title: "Curva-S",
    category: "Construction ERP",
    accent: "purple",
    year: "2023",
    role: "Backend Lead",
    tagline:
      "An ERP-style platform that keeps big, segmented construction projects from drifting off the rails.",
    tech: ["Laravel", "PostgreSQL", "REST API"],
    overview:
      "Construction projects are messy: budgets, manpower, subcontractors, and warehouses all moving at once. Curva-S pulls it into one platform covering project and prospectus control, BoQ/RAB estimation, tendering, payroll, subcontractor and supplier management, and material warehouse tracking.",
    contributions: [
      "Led backend and database design as the backend lead.",
      "Owned the database schema for a deeply relational ERP domain.",
      "Set coding standards and ran PR reviews for the team.",
      "Built RESTful APIs with standardized responses, auth, and error handling.",
    ],
    featured: true,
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
    tech: ["Laravel", "Filament", "Docker", "Traefik", "VPS"],
    overview:
      "Grobax connects suppliers with end users and resellers, covering purchase orders, supply requests, warehouse and factory flow, delivery, and payment. The kind of system where the admin panel matters as much as the API.",
    contributions: [
      "Built the backend API and a Filament admin panel clients run themselves.",
      "Owned production infra on a self-managed VPS with Docker & Traefik.",
      "Modeled the order-to-delivery lifecycle across multiple party types.",
    ],
    featured: true,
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
    tech: ["Go", "Next.js", "React"],
    overview:
      "Running a dairy farm means tracking a lot of living, moving things. Mazaraat handles livestock and barn management, milk production, health and vaccination records, weight tracking, and feed management, all in one place.",
    contributions: [
      "Built the Go backend from the ground up.",
      "Built the Next.js + React frontend.",
      "Designed the domain model for livestock lifecycle and production data.",
    ],
    featured: true,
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
    tech: ["Laravel", "Filament", "REST API"],
    overview:
      "A hospital HR system handling leave, overtime, and payroll. The web side runs on Filament, while a mobile app talks to the same data through a clean REST API.",
    contributions: [
      "Built the Laravel backend and Filament admin panel.",
      "Exposed REST APIs consumed by the companion mobile app.",
      "Implemented payroll and attendance logic with audit-friendly records.",
    ],
    featured: true,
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
    title: "Toko Racing",
    category: "Marketplace",
    accent: "pink",
    year: "2022",
    role: "Backend & Infra",
    tagline:
      "An automotive-parts marketplace browsable by model and manufacturer.",
    tech: ["Laravel", "Filament", "Docker", "VPS"],
    overview:
      "An automotive-parts marketplace with a catalog organized by model and manufacturer, plus ordering, shipping, and payment. Finding the right part is the whole game, so the catalog structure had to be right.",
    contributions: [
      "Built the Laravel API and Filament admin panel.",
      "Designed the catalog model around vehicle model & manufacturer.",
      "Managed the deployment infrastructure.",
    ],
    featured: true,
  },
  {
    slug: "paketur",
    title: "Paketur",
    category: "Tour Marketplace",
    accent: "yellow",
    year: "2022",
    role: "Backend",
    tagline:
      "A marketplace connecting tour agencies with travelers, payments included.",
    tech: ["Laravel", "REST API"],
    overview:
      "Paketur connects tour agencies with travelers, supporting tour creation, booking, and in-app payment. A two-sided marketplace where the booking flow needs to feel effortless.",
    contributions: [
      "Built the backend API powering the marketplace.",
      "Implemented tour creation, booking, and in-app payment flows.",
    ],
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
