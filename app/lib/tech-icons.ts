import type { IconType } from "react-icons";
import {
  SiLaravel,
  SiFilament,
  SiLivewire,
  SiGo,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiDocker,
  SiTraefikproxy,
  SiNginx,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiMongodb,
  SiMinio,
  SiBitbucket,
  SiBun,
  SiPrisma,
  SiTurborepo,
  SiVercel,
  SiFlutter,
} from "react-icons/si";

/**
 * Maps a tech label to its simple-icons logo, for badges across the site.
 * Labels without an entry (REST, REST API, CI/CD, VPS, OOP, ...) render as
 * plain text.
 */
export const techIcons: Record<string, IconType> = {
  Laravel: SiLaravel,
  Filament: SiFilament,
  Livewire: SiLivewire,
  Go: SiGo,
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  Tailwind: SiTailwindcss,
  Docker: SiDocker,
  Traefik: SiTraefikproxy,
  nginx: SiNginx,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Redis: SiRedis,
  MongoDB: SiMongodb,
  MinIO: SiMinio,
  "Bitbucket Pipelines": SiBitbucket,
  Bun: SiBun,
  Prisma: SiPrisma,
  Turborepo: SiTurborepo,
  Vercel: SiVercel,
  Flutter: SiFlutter,
};
