import { test, expect } from "@playwright/test";

// A glyph the web font lacks is drawn by the fallback, so its width then changes with the fallback.
const ACCENTS = "ÁÀÂÃÉÊÍÓÔÕÚÇáàâãéêíóôõúç–—’“”§·−";

// The family name is whatever next/font/local generated: read it from an element that uses it.
for (const [font, selector, weight] of [["Chakra Petch", "h2", 600], ["Figtree", "body", 400], ["Figtree", "body", 600]] as const) {
  test(`${font} ${weight} has every Portuguese accent and mark used by the page`, async ({ page }) => {
    await page.goto("/pt");
    await page.evaluate(() => document.fonts.ready);
    const missing = await page.evaluate(
      async ({ selector, weight, chars }) => {
        const family = getComputedStyle(document.querySelector(selector)!).fontFamily.split(",")[0].replace(/["']/g, "");
        const spec = `${weight} 100px "${family}"`;
        const loaded = await document.fonts.load(spec, chars);
        if (!loaded.length) return ["font not found"];
        const ctx = document.createElement("canvas").getContext("2d")!;
        const width = (c: string, fallback: string) => {
          ctx.font = `${spec}, ${fallback}`;
          return ctx.measureText(c).width;
        };
        return Array.from(chars).filter((c) => width(c, "monospace") !== width(c, "serif"));
      },
      { selector, weight, chars: ACCENTS },
    );
    expect(missing).toEqual([]);
  });
}
