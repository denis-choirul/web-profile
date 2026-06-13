"use client";

import { useSyncExternalStore } from "react";

// Read the dark state straight from the DOM (set by the no-FOUC script),
// subscribing via a MutationObserver. This is the lint-clean, hydration-safe
// way to read an external system instead of useState + useEffect.
function subscribe(onChange: () => void) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => obs.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => false;

/** Returns the current dark state and a toggle, synced across the app. */
export function useDarkMode(): [boolean, () => void] {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = !dark;
    const el = document.documentElement;
    el.classList.toggle("dark", next); // MutationObserver triggers a re-render
    el.style.colorScheme = next ? "dark" : "light";
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return [dark, toggle];
}
