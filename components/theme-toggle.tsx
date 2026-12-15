"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./icons";

const isNight = () => document.documentElement.dataset.theme !== "light";

/**
 * Night/Day switch. The choice lives in localStorage ("theme") and in `data-theme` on <html>;
 * the inline script in the layout applies it before the first paint, so there is no flash.
 * Without a saved choice the page is always Noite, whatever the system says. Pressed = Night.
 */
export function ThemeToggle({ label }: { label: string }) {
  const [night, setNight] = useState<boolean | null>(null);
  useEffect(() => setNight(isNight()), []);

  function flip() {
    const next = isNight() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode: the choice just lasts until the page closes */
    }
    setNight(next === "dark");
  }

  return (
    <button
      type="button"
      onClick={flip}
      aria-label={label}
      aria-pressed={night ?? undefined}
      className="grid size-11 place-items-center rounded-md text-ink"
    >
      <MoonIcon className="theme-moon size-6" />
      <SunIcon className="theme-sun size-6" />
    </button>
  );
}
