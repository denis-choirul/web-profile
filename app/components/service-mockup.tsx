import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import { accentVar, type Accent } from "@/app/data/projects";
import { TerminalMockup } from "@/app/components/terminal-mockup";

export type ServiceKind = "backend" | "frontend" | "infra" | "data";

/**
 * Decorative "product shot" per service. Each kind has a distinct composition
 * (window vs bare tables, floating chips, an overlapping phone) so the cards
 * don't all read as "one centered window". Purely visual, so it's aria-hidden.
 * `active` (true while the card is hovered) drives the infra terminal's typing.
 */
export function ServiceMockup({
  kind,
  accent,
  active = false,
}: {
  kind: ServiceKind;
  accent: Accent;
  active?: boolean;
}) {
  const color = accentVar[accent];
  const soft = `color-mix(in srgb, ${color} 28%, transparent)`;

  return (
    <div aria-hidden="true" className="relative">
      {kind === "backend" && (
        <>
          <Backend soft={soft} />
          <Chip
            className="-left-2 -top-2 scale-50 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 group-hover:delay-150"
            dotColor="#10b981"
          >
            200 OK
          </Chip>
        </>
      )}
      {kind === "frontend" && (
        <>
          <Frontend color={color} soft={soft} />
          <Phone color={color} soft={soft} />
        </>
      )}
      {kind === "infra" && (
        <>
          <TerminalMockup color={color} active={active} />
          <Chip
            className="-right-2 -top-2 scale-50 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 group-hover:delay-[2300ms]"
            dotColor="#10b981"
          >
            deployed
          </Chip>
        </>
      )}
      {kind === "data" && <Data color={color} />}
    </div>
  );
}

/** Small floating pill that peeks outside a mockup, for a layered feel. */
function Chip({
  className,
  dotColor,
  children,
}: {
  className?: string;
  dotColor?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "absolute z-20 flex items-center gap-1 rounded-full bg-white px-2 py-1 font-mono text-[9px] font-semibold text-black/70 shadow-[0_10px_22px_-10px_rgba(0,0,0,0.5)] ring-1 ring-black/5",
        className,
      )}
    >
      {dotColor && (
        <span
          className="size-1.5 rounded-full"
          style={{ backgroundColor: dotColor }}
        />
      )}
      {children}
    </span>
  );
}

/** Tiny phone mockup that overlaps the dashboard's left edge. */
function Phone({ color, soft }: { color: string; soft: string }) {
  return (
    <div className="absolute -left-3 bottom-3 z-20 w-12 -rotate-6 rounded-[10px] bg-white p-1.5 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/10">
      <div className="space-y-1">
        <span
          className="block h-1.5 w-2/3 rounded"
          style={{ backgroundColor: color }}
        />
        <span className="block h-1 w-full rounded bg-black/10" />
        <span className="block h-1 w-3/4 rounded bg-black/10" />
        <span
          className="mt-1 block h-5 rounded"
          style={{ backgroundColor: soft }}
        />
      </div>
    </div>
  );
}

function Window({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-t-xl bg-white/95 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] ring-1 ring-black/5">
      <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2.5">
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
        {label && (
          <span className="ml-2 font-mono text-[10px] text-black/30">
            {label}
          </span>
        )}
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

function Backend({ soft }: { soft: string }) {
  const routes: [string, string, boolean][] = [
    ["GET", "/api/projects", true],
    ["POST", "/api/orders", false],
    ["GET", "/api/users", true],
  ];
  return (
    <Window label="api">
      <div className="space-y-1.5">
        {routes.map(([method, path, isGet]) => (
          <div key={path} className="flex items-center gap-2">
            <span
              className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold"
              style={
                isGet
                  ? {
                      backgroundColor: "color-mix(in srgb, #10b981 18%, transparent)",
                      color: "#047857",
                    }
                  : { backgroundColor: soft, color: "rgba(0,0,0,0.7)" }
              }
            >
              {method}
            </span>
            <span className="font-mono text-[10px] text-black/55">{path}</span>
          </div>
        ))}
        <div className="mt-1 flex items-center gap-2">
          <span
            className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold"
            style={{
              backgroundColor: "color-mix(in srgb, #10b981 18%, transparent)",
              color: "#047857",
            }}
          >
            200
          </span>
          <span className="font-mono text-[10px] text-black/45">
            application/json
          </span>
        </div>
        <div className="space-y-0.5 rounded-md bg-black/[0.04] px-2.5 py-2 font-mono text-[9px] leading-relaxed text-black/45 lg:hidden">
          <div className="text-black/35">{"{"}</div>
          <div className="pl-2.5">
            <span className="text-black/60">&quot;id&quot;</span>: 12,
          </div>
          <div className="pl-2.5">
            <span className="text-black/60">&quot;status&quot;</span>:{" "}
            <span style={{ color: "#047857" }}>&quot;ok&quot;</span>
          </div>
          <div className="text-black/35">{"}"}</div>
        </div>
      </div>
    </Window>
  );
}

function Frontend({ color, soft }: { color: string; soft: string }) {
  const bars = [45, 60, 40, 80, 55, 90, 70];
  return (
    <Window label="dashboard">
      {/* top bar */}
      <div className="mb-2.5 flex items-center gap-2">
        <span className="size-2.5 rounded-full" style={{ backgroundColor: color }} />
        <span className="h-1.5 w-8 rounded bg-black/10" />
        <span className="h-1.5 w-6 rounded bg-black/10" />
        <span className="ml-auto flex items-center gap-1.5">
          <span
            className="size-1.5 animate-pulse rounded-full"
            style={{ backgroundColor: color }}
          />
          <span
            className="h-4 w-9 rounded-md"
            style={{ backgroundColor: color }}
          />
        </span>
      </div>

      <div className="flex gap-3">
        {/* sidebar */}
        <div className="flex w-9 shrink-0 flex-col gap-1.5">
          <span className="h-1.5 rounded" style={{ backgroundColor: color }} />
          <span className="h-1.5 w-4/5 rounded bg-black/10" />
          <span className="h-1.5 w-3/5 rounded bg-black/10" />
          <span className="h-1.5 w-4/5 rounded bg-black/10" />
          <span className="h-1.5 w-2/3 rounded bg-black/10" />
        </div>

        {/* main */}
        <div className="flex flex-1 flex-col gap-2.5">
          {/* stat cards */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md bg-black/[0.04] px-2 py-1.5">
              <span className="font-display text-base font-bold leading-none text-black/70">
                12.4k
              </span>
              <span className="mt-1 block h-1 w-8 rounded bg-black/10" />
            </div>
            <div className="rounded-md px-2 py-1.5" style={{ backgroundColor: soft }}>
              <span className="font-display text-base font-bold leading-none text-black/70">
                +24%
              </span>
              <span className="mt-1 block h-1 w-6 rounded bg-black/15" />
            </div>
          </div>

          {/* bar chart, rises on hover */}
          <div className="flex h-12 items-end gap-1">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 origin-bottom scale-y-[0.4] rounded-t transition-transform duration-500 ease-out group-hover:scale-y-100"
                style={{
                  height: `${h}%`,
                  transitionDelay: `${i * 60}ms`,
                  backgroundColor: i === bars.length - 1 ? color : soft,
                }}
              />
            ))}
          </div>

          {/* progress, fills on hover */}
          <div className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
            <span
              className="block h-full w-full origin-left scale-x-[0.3] rounded-full transition-transform duration-700 ease-out group-hover:scale-x-100"
              style={{ backgroundColor: color }}
            />
          </div>
        </div>
      </div>
    </Window>
  );
}

function Data({ color }: { color: string }) {
  // Compact ER diagram with a staggered layout and elbow-routed relation lines
  // (a crow's foot on the "many" end), so it reads like a real, busy schema.
  // Polyline points are in the viewBox space; endpoints sit at node centers.
  const links = [
    "14,9.6 14,24 46,24", // users -> orders
    "46,24 46,7.2 80,7.2", // orders -> payments
    "46,24 46,50.4", // orders -> order_items
    "80,37.2 80,50.4 46,50.4", // products -> order_items
    "13,39.6 13,37.2 80,37.2", // categories -> products
  ];
  return (
    <div className="relative h-44 w-full">
      <svg
        viewBox="0 0 100 60"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* faint base so relations stay visible at rest */}
          {links.map((points, i) => (
            <polyline
              key={`base-${i}`}
              points={points}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              stroke="rgba(0,0,0,0.18)"
            />
          ))}
          {/* soft pulse that flows along each line, looping while hovered */}
          {links.map((points, i) => (
            <polyline
              key={`flow-${i}`}
              className="erd-flow-line"
              points={points}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              stroke="rgba(0,0,0,0.5)"
              pathLength={1}
              strokeDasharray="0.12 0.88"
            />
          ))}
        </g>
      </svg>

      <TableNode color={color} name="users" style={{ left: "14%", top: "16%" }} />
      <TableNode
        color={color}
        name="orders"
        style={{ left: "46%", top: "40%" }}
        feet={["left"]}
      />
      <TableNode
        color={color}
        name="payments"
        style={{ left: "80%", top: "12%" }}
        feet={["left"]}
      />
      <TableNode
        color={color}
        name="categories"
        style={{ left: "13%", top: "66%" }}
      />
      <TableNode
        color={color}
        name="products"
        style={{ left: "80%", top: "62%" }}
        feet={["left"]}
      />
      <TableNode
        color={color}
        name="order_items"
        style={{ left: "46%", top: "84%" }}
        feet={["up", "right"]}
      />
    </div>
  );
}

type Foot = "left" | "right" | "up";

/** A tiny table box in the ER diagram: name header + a couple of stub rows. */
function TableNode({
  color,
  name,
  style,
  feet = [],
}: {
  color: string;
  name: string;
  style: CSSProperties;
  feet?: Foot[];
}) {
  return (
    <div
      className="absolute z-10 w-20 -translate-x-1/2 -translate-y-1/2 rounded-md bg-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.5)] ring-1 ring-black/10"
      style={style}
    >
      <div
        className="truncate rounded-t-md px-1.5 py-1 font-mono text-[8px] font-semibold leading-none text-white"
        style={{ backgroundColor: `color-mix(in srgb, ${color} 45%, #1b1a27)` }}
      >
        {name}
      </div>
      <div className="space-y-1 px-1.5 py-1.5">
        <span className="block h-1 w-full rounded-sm bg-black/10" />
        <span className="block h-1 w-2/3 rounded-sm bg-black/10" />
      </div>
      {feet.map((d) => (
        <CrowFoot key={d} dir={d} />
      ))}
    </div>
  );
}

/** Crow's-foot marker for the "many" end, sitting just outside a node edge. */
function CrowFoot({ dir }: { dir: Foot }) {
  const pos =
    dir === "left"
      ? "-left-2 top-1/2 -translate-y-1/2"
      : dir === "right"
        ? "-right-2 top-1/2 -translate-y-1/2"
        : "-top-2 left-1/2 -translate-x-1/2";
  const path =
    dir === "left"
      ? "M0 4 L8 1 M0 4 L8 4 M0 4 L8 7"
      : dir === "right"
        ? "M8 4 L0 1 M8 4 L0 4 M8 4 L0 7"
        : "M4 0 L1 8 M4 0 L4 8 M4 0 L7 8";
  return (
    <svg
      viewBox="0 0 8 8"
      className={`absolute size-2 ${pos}`}
      fill="none"
      stroke="rgba(0,0,0,0.5)"
      strokeWidth={1.2}
      strokeLinecap="round"
    >
      <path d={path} />
    </svg>
  );
}
