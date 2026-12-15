import { test, expect } from "@playwright/test";

test("the site opens in Noite whatever the system says; Dia only by the button", async ({ browser }) => {
  for (const scheme of ["dark", "light"] as const) {
    const ctx = await browser.newContext({ colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), scheme).toBe("rgb(29, 20, 64)");
    expect(await page.evaluate(() => document.documentElement.getAttribute("data-theme"))).toBeNull();
    await ctx.close();
  }
  const ctx = await browser.newContext({ colorScheme: "light" });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: /theme|tema/i }).click();
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(246, 243, 255)");
  await ctx.close();
});

test("body uses Figtree and headings use Chakra Petch", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const body = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  const h2 = await page.evaluate(() => getComputedStyle(document.querySelector("h2")!).fontFamily);
  expect(body).toMatch(/figtree/i);
  expect(h2).toMatch(/chakra ?petch/i);
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.replace(/["']/g, "")),
  );
  expect(loaded.join(",")).toMatch(/figtree/i);
  expect(loaded.join(",")).toMatch(/chakra ?petch/i);
});

test("base text is 17px with line-height 1.6", async ({ page }) => {
  await page.goto("/");
  const s = await page.evaluate(() => {
    const c = getComputedStyle(document.body);
    return { size: c.fontSize, lh: parseFloat(c.lineHeight) / parseFloat(c.fontSize) };
  });
  expect(s.size).toBe("17px");
  expect(s.lh).toBeCloseTo(1.6, 2);
});

test("no MUI or Emotion left in the page", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.locator('[class*="Mui"], style[data-emotion]').count()).toBe(0);
  expect(requests.filter((u) => /roboto/i.test(u))).toEqual([]);
});

test("no hydration or console errors across 12 loads of each language", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  for (let i = 0; i < 12; i++) {
    for (const path of ["/", "/pt"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(300); // let hydration run before reading errors
    }
  }
  expect(errors).toEqual([]);
});
