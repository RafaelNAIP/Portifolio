import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const NIGHT_BG = "rgb(29, 20, 64)";
const DAY_BG = "rgb(246, 243, 255)";
const toggle = (page: Page) => page.getByRole("button", { name: /theme|tema/i });
const bg = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const attr = (page: Page) => page.evaluate(() => document.documentElement.getAttribute("data-theme"));

test.describe("theme button", () => {
  test("starts on Noite with a dark or a light system, flips to Dia and back, announcing its state", async ({ browser }) => {
    for (const scheme of ["dark", "light"] as const) {
      const ctx = await browser.newContext({ colorScheme: scheme });
      const page = await ctx.newPage();
      await page.goto("/");
      expect(await bg(page), scheme).toBe(NIGHT_BG);
      await expect(toggle(page)).toHaveCount(1);
      await expect(toggle(page)).toHaveAttribute("aria-pressed", "true");
      await toggle(page).click();
      expect(await attr(page)).toBe("light");
      await expect.poll(() => bg(page)).toBe(DAY_BG);
      await expect(toggle(page)).toHaveAttribute("aria-pressed", "false");
      await toggle(page).click();
      expect(await attr(page)).toBe("dark");
      await expect.poll(() => bg(page)).toBe(NIGHT_BG);
      await ctx.close();
    }
  });

  test("the choice is kept after a reload and on the other language", async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: "dark" });
    const page = await ctx.newPage();
    await page.goto("/");
    await toggle(page).click();
    await expect.poll(() => bg(page)).toBe(DAY_BG);
    await page.reload();
    expect(await attr(page)).toBe("light");
    expect(await bg(page)).toBe(DAY_BG);
    await page.goto("/pt");
    expect(await bg(page)).toBe(DAY_BG);
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light");
    await ctx.close();
  });

  test("a stored choice wins over the system, and a broken value falls back to Noite", async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: "light" });
    const page = await ctx.newPage();
    // Seed once: the init script runs again on every navigation, and the reload must see the broken value.
    await page.addInitScript(() => {
      if (!sessionStorage.getItem("seeded")) {
        sessionStorage.setItem("seeded", "1");
        localStorage.setItem("theme", "light");
      }
    });
    await page.goto("/");
    expect(await bg(page)).toBe(DAY_BG);
    await page.evaluate(() => localStorage.setItem("theme", "banana"));
    await page.reload();
    expect(await attr(page)).toBeNull();
    expect(await bg(page)).toBe(NIGHT_BG);
    await ctx.close();
  });

  test("no flash: the right theme is painted even before any script bundle runs", async ({ browser }) => {
    for (const [system, stored, expected] of [
      ["dark", "light", DAY_BG],
      ["light", "dark", NIGHT_BG],
    ] as const) {
      const ctx = await browser.newContext({ colorScheme: system });
      const page = await ctx.newPage();
      await page.addInitScript((v) => localStorage.setItem("theme", v), stored);
      await page.route(/\/_next\/static\/.*\.js/, (r) => r.abort());
      await page.goto("/", { waitUntil: "domcontentloaded" });
      expect(await attr(page), `${system}/${stored}`).toBe(stored);
      expect(await bg(page), `${system}/${stored}`).toBe(expected);
      await ctx.close();
    }
  });

  test("keyboard: Tab reaches the button and Space flips the theme", async ({ browser }) => {
    const ctx = await browser.newContext({ colorScheme: "dark" });
    const page = await ctx.newPage();
    await page.goto("/");
    await toggle(page).focus();
    await expect(toggle(page)).toBeFocused();
    await page.keyboard.press("Space");
    await expect.poll(() => bg(page)).toBe(DAY_BG);
    await ctx.close();
  });

  for (const path of ["/", "/pt"]) {
    test(`axe after flipping the theme by hand: ${path}`, async ({ browser }) => {
      for (const system of ["dark", "light"] as const) {
        const ctx = await browser.newContext({ colorScheme: system });
        const page = await ctx.newPage();
        await page.goto(path);
        await toggle(page).click();
        await expect
          .poll(() => page.evaluate(() => document.getAnimations().filter((a) => a instanceof CSSTransition).length))
          .toBe(0);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
        await ctx.close();
      }
    });
  }
});

// Color roles from PLANO.md, section 4: action only on what is clicked and on the pawn;
// pink only on achievements and career houses; cards only where something is clickable.
const COLORS = {
  dark: { action: "rgb(255, 201, 60)", mark: "rgb(255, 107, 154)", surface: "rgb(42, 31, 92)" },
  light: { action: "rgb(91, 52, 201)", mark: "rgb(184, 34, 90)", surface: "rgb(255, 255, 255)" },
};

for (const scheme of ["dark", "light"] as const) {
  test.describe(`color roles in ${scheme === "dark" ? "Noite" : "Dia"}`, () => {
    test.use({ colorScheme: scheme });
    test.beforeEach(async ({ page }) => {
      if (scheme === "light") await page.addInitScript(() => localStorage.setItem("theme", "light"));
    });

    for (const path of ["/", "/pt"]) {
      test(`action color only on links, buttons and the pawn (${path})`, async ({ page }) => {
        await page.goto(path);
        const bad = await page.evaluate((action) => {
          const out: string[] = [];
          for (const el of Array.from(document.querySelectorAll("body *"))) {
            if (el.closest("a, button, [data-pawn]")) continue;
            const cs = getComputedStyle(el);
            const used: string[] = [];
            if (cs.color === action) used.push("color");
            if (cs.backgroundColor === action) used.push("background");
            if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopColor === action) used.push("border");
            if (el instanceof SVGElement && (cs.fill === action || cs.stroke === action)) used.push("svg");
            if (used.length) out.push(`${el.tagName}.${el.className?.toString().slice(0, 40)}: ${used.join(",")}`);
          }
          return out;
        }, COLORS[scheme].action);
        expect(bad).toEqual([]);
      });

      test(`pink only on milestones and career houses (${path})`, async ({ page }) => {
        await page.goto(path);
        const found = await page.evaluate((mark) => {
          const out: string[] = [];
          let milestones = 0;
          for (const el of Array.from(document.querySelectorAll("body *"))) {
            const cs = getComputedStyle(el);
            const pink =
              cs.color === mark ||
              cs.backgroundColor === mark ||
              (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopColor === mark) ||
              (el instanceof SVGElement && (cs.fill === mark || cs.stroke === mark));
            if (!pink) continue;
            if (el.closest("[data-milestone]")) milestones++;
            else out.push(`${el.tagName}.${el.className?.toString().slice(0, 40)}`);
          }
          return { out, milestones };
        }, COLORS[scheme].mark);
        expect(found.out).toEqual([]);
        // 3 career houses + the metrics (35%, 15+, 90%) + the career house of the board
        expect(found.milestones).toBeGreaterThanOrEqual(7);
      });

      test(`no card (surface fill) in experience, skills and education (${path})`, async ({ page }) => {
        await page.goto(path);
        const cards = await page.evaluate((surface) => {
          return Array.from(document.querySelectorAll("#experience *, #skills *, #education *"))
            .filter((el) => !el.closest("a, button") && getComputedStyle(el).backgroundColor === surface)
            .map((el) => `${el.tagName}.${el.className?.toString().slice(0, 40)}`);
        }, COLORS[scheme].surface);
        expect(cards).toEqual([]);
      });

      test(`every project article with a link is a card; the ones without are not (${path})`, async ({ page }) => {
        await page.goto(path);
        const result = await page.evaluate((surface) =>
          Array.from(document.querySelectorAll("#projects article")).map((a) => ({
            links: a.querySelectorAll("a").length,
            filled: getComputedStyle(a).backgroundColor === surface,
          })),
        COLORS[scheme].surface);
        expect(result.length).toBe(4);
        for (const r of result) expect(r.filled, JSON.stringify(r)).toBe(r.links > 0);
      });
    }
  });
}

test("the pawn is yellow in both themes and has a dark outline only in Dia", async ({ browser }) => {
  for (const [scheme, fill, stroke] of [
    ["dark", "rgb(255, 201, 60)", "rgba(0, 0, 0, 0)"],
    ["light", "rgb(255, 201, 60)", "rgb(29, 20, 64)"],
  ] as const) {
    const ctx = await browser.newContext({ colorScheme: scheme });
    const page = await ctx.newPage();
    if (scheme === "light") await page.addInitScript(() => localStorage.setItem("theme", "light"));
    await page.goto("/");
    const pawn = await page.locator("[data-pawn] [data-pawn-body]").first().evaluate((el) => {
      const cs = getComputedStyle(el);
      return { fill: cs.fill, stroke: cs.stroke };
    });
    expect(pawn.fill, scheme).toBe(fill);
    expect(pawn.stroke, scheme).toBe(stroke);
    await ctx.close();
  }
});
