"use client";

import { useEffect, useRef, useState } from "react";

/**
 * For an animation that plays once, the first time its element shows up. The server renders the
 * finished content; only after JavaScript runs, and only if the element is still below the screen,
 * it goes "pending" (hidden by CSS), then "play" for `ms`, then back to plain (undefined).
 * With reduced motion nothing is ever hidden (the CSS also checks it).
 */
export function useRevealOnce<T extends HTMLElement>(ms: number) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<"pending" | "play">();

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return; // may have been read already: never hide it
    setState("pending");
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setState("play");
        timer = window.setTimeout(() => setState(undefined), ms);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [ms]);

  return [ref, state] as const;
}
