import { test, expect, type Page } from "@playwright/test";
import { animations } from "./motion-helpers";

const ANSWER =
  "No. On your turn you take exactly one action: buy 2 cards, play 1 card by paying its cost in coins, or rest and gain 2 coins. So you can't buy cards and play a card in the same turn.";
const bubble = (page: Page) => page.locator("#easyboardgame figure [data-chat-reply]");

/** What can be seen of the answer and of the seal right now. */
const shown = (page: Page) =>
  bubble(page).evaluate((el) => {
    const visible = (n: Element) => getComputedStyle(n).opacity === "1";
    const typed = el.querySelector("[data-typed]");
    const real = el.querySelector("[data-answer]")!;
    return {
      answer: visible(real)
        ? real.textContent!
        : Array.from(typed?.children ?? []).filter(visible).map((w) => w.textContent!.trim()).join(" "),
      seal: visible(el.querySelector("[data-source]")!),
    };
  });

async function open(page: Page) {
  await page.goto("/");
  await page.waitForLoadState("load");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("nav[data-trail] a[aria-current]")).toHaveCount(1); // hydrated
}
const show = (page: Page) => bubble(page).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));

test("waits off screen, then writes the answer and lights the seal in 2s, once", async ({ page }) => {
  await open(page);
  await expect.poll(() => shown(page)).toEqual({ answer: "", seal: false });
  expect(await animations(page, "[data-chat-reply]")).toEqual([]);

  await show(page);
  await expect.poll(async () => (await animations(page, "[data-chat-reply]")).length).toBeGreaterThan(10);
  const all = await animations(page, "[data-chat-reply]");
  expect(Math.max(...all.map((a) => a.end))).toBe(2000);
  for (const a of all) {
    expect(a.iterations).toBe(1);
    expect(a.properties.filter((p) => !["transform", "opacity"].includes(p))).toEqual([]);
  }
  // Word after word: partly written in the middle of the way.
  await expect.poll(async () => (await shown(page)).answer.length, { intervals: [50] }).toBeGreaterThan(10);
  const middle = await shown(page);
  expect(ANSWER.startsWith(middle.answer)).toBe(true);
  expect(middle.answer.length).toBeLessThan(ANSWER.length);
  expect(middle.seal).toBe(false);

  await expect.poll(() => shown(page), { timeout: 4000 }).toEqual({ answer: ANSWER, seal: true });
  await expect(bubble(page).locator("[data-typed]")).toHaveCount(0);

  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await show(page);
  await page.waitForTimeout(200);
  expect(await animations(page, "[data-chat-reply]")).toEqual([]);
  expect(await shown(page)).toEqual({ answer: ANSWER, seal: true });
});

test("a screen reader gets the whole answer at once, before and while it is written", async ({ page }) => {
  await open(page);
  const figure = page.locator("#easyboardgame figure");
  for (const step of ["pending", "writing"]) {
    if (step === "writing") await show(page);
    await expect(bubble(page).locator("[data-typed]")).toHaveAttribute("aria-hidden", "true");
    const tree = await figure.ariaSnapshot();
    expect(tree, step).toContain(ANSWER);
    expect(tree.split("exactly one action").length, step).toBe(2); // once, not twice
    expect(tree, step).toContain("§3");
  }
});

test("reduced motion: the answer and the seal are complete from the start", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  expect(await shown(page)).toEqual({ answer: ANSWER, seal: true });
  await show(page);
  expect(await animations(page, "[data-chat-reply]")).toEqual([]);
  expect(await shown(page)).toEqual({ answer: ANSWER, seal: true });
});

test("already on screen when the page loads: never hidden", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 3000 });
  await open(page);
  await page.waitForTimeout(200);
  expect(await shown(page)).toEqual({ answer: ANSWER, seal: true });
  expect(await animations(page, "[data-chat-reply]")).toEqual([]);
});

test("without JavaScript, or if the scripts never arrive, everything is visible", async ({ browser }) => {
  for (const javaScriptEnabled of [false, true]) {
    const ctx = await browser.newContext({ javaScriptEnabled });
    const page = await ctx.newPage();
    await page.route(/\/_next\/static\/.*\.js/, (r) => r.abort());
    await page.goto("/", { waitUntil: "domcontentloaded" });
    expect(await shown(page), `js ${javaScriptEnabled}`).toEqual({ answer: ANSWER, seal: true });
    await ctx.close();
  }
});
