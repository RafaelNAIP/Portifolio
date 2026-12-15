"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { PawnShape } from "./pawn";
import { currentSection } from "./trail-position";

/**
 * Seven houses, one per section, and the pawn on the one being read: a thin bar on top, a rail on
 * the side of wide screens (styles in globals.css). State only changes when the house changes; the
 * walk itself is a CSS transition of `transform`.
 */
export function Trail({ label, sections }: { label: string; sections: { id: string; name: string }[] }) {
  const [current, setCurrent] = useState<number | null>(null);
  const ids = sections.map((s) => s.id).join(" ");

  useEffect(() => {
    const names = ids.split(" ");
    const root = document.documentElement;
    const elements = names.map((id) => document.getElementById(id)!);
    const px = (value: string) => parseFloat(value) || 0;
    let frame = 0;
    let timer = 0;
    // A clicked section holds the pawn: near the end of the page it cannot reach the top of the screen.
    let pin: { index: number; y: number; arrived: boolean } | null = null;

    const update = () => {
      frame = 0;
      const maxScroll = root.scrollHeight - root.clientHeight;
      if (pin) {
        if (Math.abs(scrollY - pin.y) <= 4) pin.arrived = true;
        else if (pin.arrived) pin = null; // it was there and the reader moved on
      }
      if (pin) return setCurrent(pin.index);
      const tops = elements.map((el) => el.getBoundingClientRect().top + scrollY);
      setCurrent(currentSection(tops, scrollY, root.clientHeight, maxScroll));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const release = () => {
      pin = null;
      schedule();
    };
    const hold = (id: string) => {
      const index = names.indexOf(id);
      if (index < 0) return release();
      const el = elements[index];
      const offset = px(getComputedStyle(el).scrollMarginTop) + px(getComputedStyle(root).scrollPaddingTop);
      const top = el.getBoundingClientRect().top + scrollY - offset;
      pin = { index, y: Math.min(Math.max(0, top), root.scrollHeight - root.clientHeight), arrived: false };
      clearTimeout(timer);
      // If the page never gets there (restored scroll, interrupted jump), follow the screen again.
      timer = window.setTimeout(() => {
        if (pin && !pin.arrived) release();
      }, 2000);
      schedule();
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as Element).closest('a[href^="#"]');
      if (link) hold(link.getAttribute("href")!.slice(1));
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("a")) release();
    };

    // A link or the address bar can change the section without a click in the page.
    const onHash = () => hold(decodeURIComponent(location.hash.slice(1)));

    addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", onPointerDown);
    const passive = { passive: true };
    addEventListener("scroll", schedule, passive);
    for (const type of ["wheel", "touchstart", "keydown", "resize"]) addEventListener(type, release, passive);
    const sizes = new ResizeObserver(schedule); // images and fonts move the sections
    sizes.observe(document.body);

    if (location.hash) onHash();
    else schedule();

    return () => {
      removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", onPointerDown);
      removeEventListener("scroll", schedule);
      for (const type of ["wheel", "touchstart", "keydown", "resize"]) removeEventListener(type, release);
      sizes.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  return (
    <nav data-trail aria-label={label} className="trail">
      <div className="trail-track">
        <ol>
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={current === i ? "location" : undefined}>
                <span aria-hidden="true" data-milestone={s.id === "experience" ? "" : undefined} className="trail-house">
                  {i + 1}
                </span>
                <span className="trail-name">{s.name}</span>
              </a>
            </li>
          ))}
        </ol>
        {current !== null && (
          <span data-trail-pawn data-pawn aria-hidden="true" className="trail-pawn" style={{ "--i": current } as CSSProperties}>
            <svg viewBox="-24 -31 48 67" focusable="false">
              <PawnShape />
            </svg>
          </span>
        )}
      </div>
    </nav>
  );
}
