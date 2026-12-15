import type { Page } from "@playwright/test";

/** Every running or filled animation/transition: what it moves and when it ends (ms). */
export const animations = (page: Page, scope = "body") =>
  page.evaluate((scope) => {
    const root = document.querySelector(scope)!;
    return document
      .getAnimations()
      .map((a) => ({ a, effect: a.effect as KeyframeEffect }))
      .filter(({ effect }) => effect.target && root.contains(effect.target))
      .map(({ a, effect }) => {
        const t = effect.getComputedTiming();
        const skip = new Set(["offset", "easing", "composite", "computedOffset"]);
        return {
          type: a.constructor.name,
          end: Math.round(Number(t.endTime)),
          iterations: t.iterations,
          properties: [...new Set(effect.getKeyframes().flatMap((k) => Object.keys(k).filter((p) => !skip.has(p))))],
        };
      });
  }, scope);
