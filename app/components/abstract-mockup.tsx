import { accentVar, type Accent } from "@/app/data/projects";

/**
 * Placeholder "product shot": a stylized app/browser window on the project's
 * accent color. Swap for real screenshots later (see SITE-PLAN.md).
 */
export function AbstractMockup({
  accent,
  seed = 0,
}: {
  accent: Accent;
  seed?: number;
}) {
  const color = accentVar[accent];
  // a few deterministic layout variants so cards don't all look identical
  const variant = seed % 3;

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden"
      style={{ backgroundColor: color }}
    >
      {/* floating window */}
      <div className="absolute inset-x-6 top-7 bottom-0 rounded-t-xl bg-white/95 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]">
        {/* window chrome */}
        <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2.5">
          <span className="size-2 rounded-full bg-black/15" />
          <span className="size-2 rounded-full bg-black/15" />
          <span className="size-2 rounded-full bg-black/15" />
        </div>

        {/* body */}
        <div className="flex h-full gap-3 p-3">
          {variant !== 2 && (
            <div className="flex w-1/4 flex-col gap-2">
              <span className="h-2 rounded bg-black/10" />
              <span className="h-2 w-4/5 rounded bg-black/10" />
              <span className="h-2 w-3/5 rounded bg-black/10" />
              <span
                className="mt-2 h-2 w-2/3 rounded"
                style={{ backgroundColor: color }}
              />
              <span className="h-2 w-1/2 rounded bg-black/10" />
            </div>
          )}
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex gap-2">
              <span
                className="h-8 flex-1 rounded-md"
                style={{ backgroundColor: `${color}55` }}
              />
              <span className="h-8 w-10 rounded-md bg-black/5" />
            </div>
            {variant === 0 && (
              <div className="grid flex-1 grid-cols-3 gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <span key={i} className="rounded-md bg-black/[0.06]" />
                ))}
              </div>
            )}
            {variant === 1 && (
              <div className="flex flex-1 flex-col gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="h-5 rounded bg-black/[0.06]" />
                ))}
              </div>
            )}
            {variant === 2 && (
              <div className="flex flex-1 items-end gap-2">
                {[40, 70, 50, 90, 60, 80].map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i % 2 ? `${color}99` : "rgba(0,0,0,0.07)",
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
