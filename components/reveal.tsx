"use client";

import type { ReactNode } from "react";
import { useRevealOnce } from "./use-reveal-once";

/** A table row whose CSS animation plays once, when it shows up (see use-reveal-once.ts). */
export function RevealRow({ ms, className, children }: { ms: number; className?: string; children: ReactNode }) {
  const [ref, state] = useRevealOnce<HTMLTableRowElement>(ms);
  return (
    <tr ref={ref} data-reveal={state} className={className}>
      {children}
    </tr>
  );
}
