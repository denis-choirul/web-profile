"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/app/lib/cn";
import { useDarkMode } from "@/app/components/theme-toggle";
import {
  HomeIcon,
  BriefcaseIcon,
  UserIcon,
  MailIcon,
  SunIcon,
  MoonIcon,
} from "@/app/components/icons";

type IconType = (props: { className?: string }) => React.ReactNode;

const items: {
  href: string;
  label: string;
  Icon: IconType;
  iconOnly?: boolean;
  /** path prefix that marks this item active, when it differs from href */
  match?: string;
}[] = [
  { href: "/", label: "Home", Icon: HomeIcon, iconOnly: true },
  { href: "/#work", label: "Work", Icon: BriefcaseIcon, match: "/work" },
  { href: "/about", label: "About", Icon: UserIcon },
  { href: "/contact", label: "Contact", Icon: MailIcon },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, toggleTheme] = useDarkMode();

  const isActive = (item: (typeof items)[number]) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.match ?? item.href);

  // Transparent over the hero, collapses into a floating island on scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 print:hidden">
      <div className="mx-auto flex w-full max-w-5xl justify-center px-4 py-3">
        <nav
          className={cn(
            "flex items-center gap-1 rounded-full p-1.5 transition-all duration-300",
            scrolled
              ? "bg-bg/80 ring-1 ring-ink/10 shadow-[0_14px_40px_-18px_rgba(0,0,0,0.45)] backdrop-blur-md"
              : "ring-1 ring-transparent",
          )}
        >
          {items.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-9 items-center gap-2 rounded-full text-sm font-medium transition-colors",
                  item.iconOnly ? "w-9 justify-center" : "px-3.5",
                  active
                    ? "bg-card text-ink shadow-sm ring-1 ring-ink/10"
                    : "text-ink/60 hover:bg-ink/5 hover:text-ink",
                )}
              >
                <item.Icon className="size-[18px] shrink-0" />
                {!item.iconOnly && (
                  <span className="hidden sm:inline">{item.label}</span>
                )}
              </Link>
            );
          })}

          <span className="mx-0.5 h-5 w-px bg-ink/10" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={dark ? "Switch to light" : "Switch to dark"}
            className="flex size-9 items-center justify-center rounded-full text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            {dark ? (
              <SunIcon className="size-[18px]" />
            ) : (
              <MoonIcon className="size-[18px]" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
