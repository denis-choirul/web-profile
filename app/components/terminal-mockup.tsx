"use client";

import { useEffect, useState } from "react";

const COMMAND = "docker compose up -d";
const SERVICES = ["traefik", "app", "postgres", "redis"];

/**
 * A tiny deploy terminal. At rest it's an idle prompt; when `active` (the card
 * is hovered) it types the command out char by char, then streams the service
 * "Started" lines. Resets on leave so it replays every hover.
 */
export function TerminalMockup({
  color,
  active,
}: {
  color: string;
  active: boolean;
}) {
  const [cmd, setCmd] = useState(0); // chars of COMMAND typed so far
  const [lines, setLines] = useState(0); // service lines streamed so far

  useEffect(() => {
    if (!active) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const revealLine = (n: number) => {
      if (cancelled) return;
      setLines(n);
      if (n < SERVICES.length) {
        timers.push(setTimeout(() => revealLine(n + 1), 190));
      }
    };
    const typeChar = (i: number) => {
      if (cancelled) return;
      setCmd(i);
      if (i < COMMAND.length) {
        timers.push(setTimeout(() => typeChar(i + 1), 42));
      } else {
        timers.push(setTimeout(() => revealLine(1), 320));
      }
    };

    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      // No animation: jump straight to the finished output.
      timers.push(
        setTimeout(() => {
          if (cancelled) return;
          setCmd(COMMAND.length);
          setLines(SERVICES.length);
        }, 0),
      );
    } else {
      timers.push(setTimeout(() => typeChar(1), 180));
    }

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      setCmd(0);
      setLines(0);
    };
  }, [active]);

  const cmdDone = cmd >= COMMAND.length;
  const allDone = cmdDone && lines >= SERVICES.length;

  return (
    <div className="overflow-hidden rounded-t-xl bg-[#1b1a27] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.55)] ring-1 ring-black/20">
      {/* terminal chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2.5">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-[10px] text-white/30">deploy</span>
      </div>
      {/* fixed height that already fits the finished output, so the window
          never grows upward as the last lines stream in */}
      <div className="min-h-[9rem] space-y-1 p-3 font-mono text-[10px] leading-relaxed">
        <div className="text-white/80">
          <span style={{ color }}>$</span> {COMMAND.slice(0, cmd)}
          {!cmdDone && <Caret color={color} />}
        </div>
        {SERVICES.slice(0, lines).map((name) => (
          <div key={name} className="flex items-center gap-2">
            <span className="text-emerald-400">✔</span>
            <span className="w-16 text-white/75">{name}</span>
            <span className="text-white/35">Started</span>
          </div>
        ))}
        {allDone && (
          <div className="flex items-center gap-1.5 text-white/80">
            <span style={{ color }}>$</span>
            <Caret color={color} />
          </div>
        )}
      </div>
    </div>
  );
}

function Caret({ color }: { color: string }) {
  return (
    <span
      className="ml-0.5 inline-block h-3 w-1.5 animate-pulse align-middle"
      style={{ backgroundColor: color }}
    />
  );
}
