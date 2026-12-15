import { test, expect, type Page } from "@playwright/test";

// Layout rules found on the screen after Phase 2: no holes inside cards and columns.
const TOL = 2;
const box = async (page: Page, sel: string) => {
  const b = await page.locator(sel).first().boundingBox();
  if (!b) throw new Error(`no box for ${sel}`);
  return { ...b, right: b.x + b.width, bottom: b.y + b.height };
};

for (const width of [1024, 1280, 1440, 1920]) {
  test.describe(`cards and columns at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    test.beforeEach(async ({ page }) => {
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      for (const img of await page.locator("main img").all()) await img.scrollIntoViewIfNeeded();
      await page.evaluate(() => scrollTo(0, 0));
    });

    test("Monorepo card: the image fills the card height and the buttons sit under the tags, in the text column", async ({ page }) => {
      const sel = "#projects article:has(#project-monorepo)";
      const card = await box(page, sel);
      const img = await box(page, `${sel} img`);
      expect(Math.abs(img.y - card.y), "image starts at the top of the card").toBeLessThanOrEqual(TOL + 1);
      expect(Math.abs(img.bottom - card.bottom), "image ends at the bottom of the card").toBeLessThanOrEqual(TOL + 1);
      const title = await box(page, `${sel} h3`);
      const tags = await box(page, `${sel} ul`);
      const live = await box(page, `${sel} a:has-text("Live")`);
      const code = await box(page, `${sel} a:has-text("Code")`);
      for (const link of [live, code]) {
        expect(link.x, "buttons are in the text column").toBeGreaterThanOrEqual(img.right - TOL);
        expect(Math.abs(link.x - title.x) <= 2 || link.x >= title.x - 2).toBe(true);
        expect(link.y, "buttons are under the tags").toBeGreaterThanOrEqual(tags.bottom - TOL);
      }
    });

    test("example chat is as tall as its content, and its row has no big hole", async ({ page }) => {
      const fig = page.getByRole("figure");
      const hole = await fig.evaluate((el) => {
        const cs = getComputedStyle(el);
        const last = el.lastElementChild!.getBoundingClientRect();
        return el.getBoundingClientRect().bottom - last.bottom - parseFloat(cs.paddingBottom) - parseFloat(cs.borderBottomWidth);
      });
      expect(hole, "empty space inside the chat box").toBeLessThanOrEqual(TOL);
      const f = await box(page, "#easyboardgame figure");
      const table = await box(page, "#easyboardgame table");
      expect(Math.abs(f.bottom - table.bottom), "chat and table end about together").toBeLessThanOrEqual(110);
    });

    test("skills fill the three-column grid with no empty cell: every row is full and balanced", async ({ page }) => {
      const groups = await page.locator("#skills h3").evaluateAll((hs) =>
        hs.map((h) => {
          const g = h.parentElement!.getBoundingClientRect();
          return { title: h.textContent, x: g.x, right: g.right, top: g.top, bottom: g.bottom };
        }),
      );
      expect(groups.map((g) => g.title)).toEqual([
        "AI",
        "Backend, data and cloud",
        "Frontend and web",
        "Mobile apps",
        "Testing and practices",
      ]);
      const area = await box(page, "#skills h3 >> xpath=../..");
      const rows = new Map<number, typeof groups>();
      for (const g of groups) {
        const key = [...rows.keys()].find((k) => Math.abs(k - g.top) < 10) ?? g.top;
        rows.set(key, [...(rows.get(key) ?? []), g]);
      }
      expect(rows.size, "three rows").toBe(3);
      for (const [, row] of rows) {
        const left = Math.min(...row.map((g) => g.x));
        const right = Math.max(...row.map((g) => g.right));
        expect(Math.abs(left - area.x), "row starts at the left edge").toBeLessThanOrEqual(TOL);
        expect(Math.abs(right - area.right), "row reaches the right edge: no empty cell").toBeLessThanOrEqual(TOL);
        const heights = row.map((g) => g.bottom - g.top);
        expect(Math.max(...heights) - Math.min(...heights), "no tall gap under a short group").toBeLessThanOrEqual(90);
      }
    });
  });
}

test.describe("at 375px", () => {
  test.use({ viewport: { width: 375, height: 800 } });
  test("skills are in the new order, one column", async ({ page }) => {
    await page.goto("/");
    expect(await page.locator("#skills h3").allTextContents()).toEqual([
      "AI",
      "Backend, data and cloud",
      "Frontend and web",
      "Mobile apps",
      "Testing and practices",
    ]);
    const xs = await page.locator("#skills h3").evaluateAll((hs) => hs.map((h) => Math.round(h.getBoundingClientRect().x)));
    expect(new Set(xs).size).toBe(1);
  });

  test("Monorepo card: image on top, buttons under the tags", async ({ page }) => {
    await page.goto("/");
    const sel = "#projects article:has(#project-monorepo)";
    const img = await box(page, `${sel} img`);
    const live = await box(page, `${sel} a:has-text("Live")`);
    const tags = await box(page, `${sel} ul`);
    expect(live.y).toBeGreaterThan(img.bottom);
    expect(live.y).toBeGreaterThanOrEqual(tags.bottom - TOL);
  });
});
