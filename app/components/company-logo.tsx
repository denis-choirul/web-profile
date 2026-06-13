import Image from "next/image";
import { cn } from "@/app/lib/cn";
import { accentVar, type Accent } from "@/app/data/projects";

/**
 * Company logo node for the experience timeline. Renders the real logo (on a
 * white circle) when `logo` is provided, otherwise falls back to initials on
 * an accent gradient.
 */
export function CompanyLogo({
  initials,
  accent,
  className,
  logo,
  name,
}: {
  initials: string;
  accent: Accent;
  className?: string;
  logo?: string;
  name?: string;
}) {
  if (logo) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-black/10",
          className,
        )}
      >
        <Image
          src={logo}
          alt={name ? `${name} logo` : ""}
          width={64}
          height={64}
          className="size-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center rounded-full font-display font-semibold text-white/95 ring-1 ring-black/10",
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(120% 120% at 30% 20%, ${accentVar[accent]} 0%, var(--ink-soft) 135%)`,
      }}
    >
      {initials}
    </div>
  );
}
