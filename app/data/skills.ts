import type { IconType } from "react-icons";
import {
  SiPhp,
  SiLaravel,
  SiLivewire,
  SiFilament,
  SiGo,
  SiSpringboot,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiReactquery,
  SiTailwindcss,
  SiBootstrap,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiMinio,
  SiDocker,
  SiTraefikproxy,
  SiNginx,
  SiLinux,
  SiGit,
  SiBun,
  SiPrisma,
  SiTurborepo,
  SiVercel,
} from "react-icons/si";
import { LuBraces, LuBoxes, LuWorkflow } from "react-icons/lu";
import type { Accent } from "@/app/data/projects";

export type Skill = {
  name: string;
  Icon?: IconType;
  /** longer label for the CV, e.g. "JavaScript (ES6+)" */
  resumeName?: string;
  /** listed on the CV only, not in the Home tech stack */
  resumeOnly?: boolean;
};

export type SkillGroup = {
  group: string;
  /** short label + one-liner for the Home tech stack */
  short: string;
  blurb: string;
  accent: Accent;
  items: Skill[];
};

/** Single source for the Home tech stack and the CV skills section. */
export const skills: SkillGroup[] = [
  {
    group: "Backend",
    short: "Backend",
    blurb: "APIs, auth, and business logic",
    accent: "teal",
    items: [
      { name: "PHP", Icon: SiPhp },
      { name: "Laravel", Icon: SiLaravel },
      { name: "Livewire", Icon: SiLivewire },
      { name: "Filament", Icon: SiFilament },
      { name: "Go", Icon: SiGo },
      { name: "Bun", Icon: SiBun },
      { name: "Elysia", Icon: LuBraces },
      { name: "Java / Spring Boot", Icon: SiSpringboot },
      { name: "REST API design", Icon: LuBraces },
      { name: "OOP", Icon: LuBoxes },
    ],
  },
  {
    group: "Frontend",
    short: "Frontend",
    blurb: "Typed, responsive interfaces",
    accent: "purple",
    items: [
      { name: "JavaScript", Icon: SiJavascript, resumeName: "JavaScript (ES6+)" },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TanStack Query", Icon: SiReactquery, resumeName: "TanStack (Start, Router, Query)" },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "HTML", resumeOnly: true },
      { name: "CSS", resumeOnly: true },
      { name: "Bootstrap", Icon: SiBootstrap },
      { name: "jQuery", resumeOnly: true },
    ],
  },
  {
    group: "Databases & Storage",
    short: "Data",
    blurb: "Schema design and modeling",
    accent: "blue",
    items: [
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "MySQL", Icon: SiMysql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "Prisma", Icon: SiPrisma },
      { name: "Redis", Icon: SiRedis },
      { name: "BullMQ", resumeOnly: true },
      { name: "MinIO", Icon: SiMinio },
    ],
  },
  {
    group: "DevOps & Tools",
    short: "Infra",
    blurb: "Self-managed deploys, kept alive",
    accent: "orange",
    items: [
      { name: "Docker", Icon: SiDocker },
      { name: "Docker Compose", Icon: SiDocker },
      { name: "Traefik", Icon: SiTraefikproxy },
      { name: "nginx", Icon: SiNginx },
      { name: "Linux VPS", Icon: SiLinux, resumeName: "Linux (Ubuntu) VPS" },
      {
        name: "CI/CD",
        Icon: LuWorkflow,
        resumeName: "CI/CD (Bitbucket Pipelines, GitHub Actions)",
      },
      { name: "Vercel", Icon: SiVercel },
      { name: "Turborepo", Icon: SiTurborepo },
      { name: "Git", Icon: SiGit },
    ],
  },
];
