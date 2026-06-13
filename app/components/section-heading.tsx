import { cn } from "@/app/lib/cn";

/** Big display heading used for section titles. */
export function SectionHeading({
  children,
  className,
  as: Tag = "h2",
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
  size?: "default" | "sm";
}) {
  const sizeClass =
    Tag === "h1"
      ? "text-5xl sm:text-7xl"
      : size === "sm"
        ? "text-3xl sm:text-5xl"
        : "text-4xl sm:text-6xl";
  return (
    <Tag
      className={cn(
        "font-display text-ink font-semibold leading-[0.95]",
        sizeClass,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
