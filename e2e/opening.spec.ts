import { test, expect, type Page } from "@playwright/test";
import { animations } from "./motion-helpers";

const board = (page: Page) => page.locator("#home [data-board]");

/** Opacity of each house and of the pawn, as painted now. */
const opacities = (page: Page) =>
  board(page).evaluate((svg) =>
    Array.from(svg.querySelectorAll("[data-house], [data-pawn-drop]")).map((el) => Number(getComputedStyle(el).opacity)),
  );

test("the houses fit in one after the other and the pawn drops last: 900ms, once", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const all = await animations(page, "#home");
  expect(all.length).toBe(8); // seven houses and the pawn
  for (const a of all) {
    expect(a.iterations).toBe(1);
    expect(a.properties.filter((p) => !["transform", "opacity"].includes(p))).toEqual([]);
  }
  const ends = all.map((a) => a.end);
  expect(Math.max(...ends)).toBe(900);
  expect(ends).toEqual([...ends].sort((a, b) => a - b)); // in order, pawn (last in the SVG) last
  expect(new Set(ends).size).toBe(8);
  await expect.poll(() => opacities(page)).toEqual(Array(8).fill(1));
});

test("title, text and buttons do not wait for the opening", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const hidden = await page.locator("#home").evaluate((home) =>
    Array.from(home.querySelectorAll("h1, p, a"))
      .filter((el) => {
        for (let n: Element | null = el; n; n = n.parentElement) {
          if (getComputedStyle(n).opacity !== "1" || n.getAnimations().length) return true;
        }
        return false;
      })
      .map((el) => el.textContent),
  );
  expect(hidden).toEqual([]);
});

test("reduced motion: the board is there, still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(await animations(page, "#home")).toEqual([]);
  expect(await opacities(page)).toEqual(Array(8).fill(1));
});

test("without JavaScript there is no hidden first frame", async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(await animations(page, "#home")).toEqual([]);
  expect(await opacities(page)).toEqual(Array(8).fill(1));
  await ctx.close();
});
