import { cn } from "@/app/lib/cn";

/** Dark pine-green pill used for little status/labels (à la reference). */
export function StatusPill({
  children,
  className,
  tone = "solid",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "solid" | "soft";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm",
        tone === "solid"
          ? "bg-ink text-bg"
          : "bg-ink/8 text-ink ring-1 ring-ink/10",
        className,
      )}
    >
      {children}
    </span>
  );
}
