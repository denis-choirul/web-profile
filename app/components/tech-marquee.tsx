import type { IconType } from "react-icons";
import {
  SiPhp,
  SiLaravel,
  SiFilament,
  SiGo,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiNginx,
  SiLinux,
  SiGit,
} from "react-icons/si";

type Tech = { name: string; Icon: IconType };

const stack: Tech[] = [
  { name: "PHP", Icon: SiPhp },
  { name: "Laravel", Icon: SiLaravel },
  { name: "Filament", Icon: SiFilament },
  { name: "Go", Icon: SiGo },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "MySQL", Icon: SiMysql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Redis", Icon: SiRedis },
  { name: "Docker", Icon: SiDocker },
  { name: "nginx", Icon: SiNginx },
  { name: "Linux", Icon: SiLinux },
  { name: "Git", Icon: SiGit },
];

const half = Math.ceil(stack.length / 2);
const rowOne = stack.slice(0, half);
const rowTwo = stack.slice(half);

/**
 * Monochrome, theme-tinted tech-stack ticker: two rows scrolling in opposite
 * directions. Purely decorative (the stack is listed on /about), so aria-hidden.
 * Each track is duplicated so the translateX(-50%) loop is seamless; CSS drives
 * the motion, so it freezes for prefers-reduced-motion via the global reset.
 */
export function TechMarquee() {
  return (
    <div className="tech-marquee-mask flex flex-col gap-6 overflow-hidden" aria-hidden="true">
      <MarqueeRow items={rowOne} />
      <MarqueeRow items={rowTwo} reverse />
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Tech[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <ul
      className={`tech-marquee flex w-max items-center gap-12 pr-12 ${
        reverse ? "tech-marquee--reverse" : ""
      }`}
    >
      {row.map((t, i) => (
        <li
          key={i}
          className="flex shrink-0 items-center gap-2.5 text-text-muted transition-colors hover:text-ink"
        >
          <t.Icon className="size-7" />
          <span className="text-base font-medium">{t.name}</span>
        </li>
      ))}
    </ul>
  );
}
