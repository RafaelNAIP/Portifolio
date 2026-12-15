import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { animations } from "./motion-helpers";

const bars = (page: Page) => page.locator("#easyboardgame table [data-bar]");
const scales = (page: Page) =>
  bars(page).evaluateAll((els) =>
    els.map((el) => {
      const t = getComputedStyle(el).transform;
      return t === "none" ? 1 : Math.round(new DOMMatrix(t).a * 100) / 100;
    }),
  );
const widths = (page: Page) => bars(page).evaluateAll((els) => els.map((el) => (el as HTMLElement).offsetWidth));

async function open(page: Page, path = "/") {
  await page.goto(path);
  await page.waitForLoadState("load");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("nav[data-trail] a[aria-current]")).toHaveCount(1); // hydrated
}
const intoView = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));

/** Walks the whole page so that every one-time animation gets its turn. */
async function walk(page: Page) {
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y < max + 300; y += 300) {
    await page.evaluate(async (y) => {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 60));
    }, Math.min(y, max));
  }
}
const settled = (page: Page) =>
  expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length), { timeout: 6000 }).toBe(0);

test.describe("token bars", () => {
  test("grow from zero to their value in 600ms when they show up, once", async ({ page }) => {
    await open(page);
    await expect(bars(page)).toHaveCount(2);
    await expect.poll(() => scales(page)).toEqual([0, 0]);
    const reserved = await widths(page);

    await intoView(page, "#easyboardgame table");
    await expect.poll(async () => (await animations(page, "#easyboardgame table")).length).toBe(2);
    for (const a of await animations(page, "#easyboardgame table")) {
      expect(a.end).toBe(600);
      expect(a.iterations).toBe(1);
      expect(a.properties).toEqual(["transform"]);
    }
    await expect.poll(() => scales(page)).toEqual([1, 1]);
    expect(await widths(page)).toEqual(reserved);
    expect(reserved[1] / reserved[0]).toBeCloseTo(8100 / 48800, 1);

    await expect.poll(async () => (await animations(page, "#easyboardgame table")).length).toBe(0);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await intoView(page, "#easyboardgame table");
    await page.waitForTimeout(200);
    expect(await animations(page, "#easyboardgame table")).toEqual([]);
  });

  test("complete with reduced motion and without JavaScript", async ({ browser }) => {
    for (const options of [{ reducedMotion: "reduce" as const }, { javaScriptEnabled: false }]) {
      const ctx = await browser.newContext(options);
      const page = await ctx.newPage();
      await page.goto("/");
      await page.waitForLoadState("load");
      expect(await scales(page), JSON.stringify(options)).toEqual([1, 1]);
      await ctx.close();
    }
  });
});

test.describe("project cards", () => {
  const card = (page: Page, name: string) => page.getByRole("article", { name, exact: true });
  const lift = (page: Page, name: string) =>
    card(page, name).evaluate((el) => {
      const t = getComputedStyle(el).transform;
      return t === "none" ? 0 : new DOMMatrix(t).m42;
    });

  test("lift on hover and on keyboard focus, in 160ms; the one with no link stays", async ({ page }) => {
    await open(page);
    await intoView(page, "#projects article");
    expect(await lift(page, "React Tower Defense Game")).toBe(0);
    await card(page, "React Tower Defense Game").hover();
    await expect.poll(() => lift(page, "React Tower Defense Game")).toBeLessThan(0);
    const transition = await card(page, "React Tower Defense Game").evaluate((el) => {
      const cs = getComputedStyle(el);
      return [cs.transitionProperty, cs.transitionDuration];
    });
    expect(transition).toEqual(["transform", "0.16s"]);

    await page.mouse.move(2, 2);
    await expect.poll(() => lift(page, "React Tower Defense Game")).toBe(0);
    await card(page, "React Tower Defense Game").getByRole("link").first().focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect.poll(() => lift(page, "React Tower Defense Game")).toBeLessThan(0);

    await card(page, "Yourview").hover();
    await page.waitForTimeout(250);
    expect(await lift(page, "Yourview")).toBe(0);
  });

  test("do not move with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page);
    await intoView(page, "#projects article");
    await card(page, "React Tower Defense Game").hover();
    await page.waitForTimeout(250);
    expect(await lift(page, "React Tower Defense Game")).toBe(0);
  });
});

test.describe("theme switch", () => {
  const toggle = (page: Page) => page.getByRole("button", { name: /theme|tema/i });
  const colorTransitions = (page: Page) =>
    page.evaluate(() =>
      document
        .getAnimations()
        .filter((a) => a.constructor.name === "CSSTransition")
        .map((a) => {
          const effect = a.effect as KeyframeEffect;
          return { property: (a as CSSTransition).transitionProperty, duration: effect.getTiming().duration };
        }),
    );

  test("colors cross-fade in 200ms on click, and only then", async ({ page }) => {
    await open(page);
    expect(await colorTransitions(page)).toEqual([]);
    await toggle(page).click();
    const running = await colorTransitions(page);
    expect(running.map((t) => t.property)).toContain("background-color");
    for (const t of running) {
      expect(t.duration).toBe(200);
      expect(["color", "background-color", "border-top-color", "border-right-color", "border-bottom-color", "border-left-color", "fill", "stroke"]).toContain(t.property);
    }
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(246, 243, 255)");
    await expect.poll(() => colorTransitions(page)).toEqual([]);
    await expect(page.locator("html")).not.toHaveAttribute("data-theme-switching", /.*/);
  });

  test("never on load, with a saved theme either", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "light"));
    await open(page);
    expect(await colorTransitions(page)).toEqual([]);
    expect(await page.evaluate(() => getComputedStyle(document.body).transitionDuration)).toBe("0s");
  });

  test("instant with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page);
    await toggle(page).click();
    expect(await colorTransitions(page)).toEqual([]);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(246, 243, 255)");
  });
});

for (const width of [375, 1024, 1280, 1440]) {
  test(`nothing shifts while the page is walked and everything animates (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page);
    await page.evaluate(() => {
      (window as any).shift = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as any) (window as any).shift += e.value;
      }).observe({ type: "layout-shift" });
    });
    const place = () =>
      page.locator("#easyboardgame").evaluate((s) =>
        Array.from(s.querySelectorAll("figure, [data-chat-reply], table, [data-source], [data-bar]")).map((el) => {
          const e = el as HTMLElement;
          return [e.offsetTop, e.offsetLeft, e.offsetWidth, e.offsetHeight].join(" ");
        }),
      );
    const before = await place();
    await walk(page);
    await intoView(page, "#easyboardgame figure");
    await intoView(page, "#easyboardgame table");
    await settled(page);
    await page.waitForTimeout(500);
    expect(await place()).toEqual(before);
    expect(await page.evaluate(() => (window as any).shift)).toBeLessThan(0.01);
  });
}

test("no animation or transition anywhere moves a layout property", async ({ page }) => {
  await open(page);
  const declared = await page.evaluate(() => {
    const out = new Set<string>();
    for (const el of Array.from(document.querySelectorAll("*"))) {
      const cs = getComputedStyle(el);
      if (cs.transitionDuration.split(",").every((d) => parseFloat(d) === 0)) continue;
      for (const p of cs.transitionProperty.split(",")) out.add(p.trim());
    }
    return [...out];
  });
  expect(declared.filter((p) => !["transform", "opacity"].includes(p))).toEqual([]);
  const keyframes = await page.evaluate(() => {
    const out = new Set<string>();
    const visit = (rules: CSSRuleList) => {
      for (const rule of Array.from(rules)) {
        if (rule instanceof CSSKeyframesRule) {
          for (const k of Array.from(rule.cssRules) as CSSKeyframeRule[]) for (const p of Array.from(k.style)) out.add(p);
        } else if ("cssRules" in rule) visit((rule as CSSGroupingRule).cssRules);
      }
    };
    for (const sheet of Array.from(document.styleSheets)) visit(sheet.cssRules);
    return [...out];
  });
  expect(keyframes.length).toBeGreaterThan(0);
  expect(keyframes.filter((p) => !["transform", "opacity"].includes(p))).toEqual([]);
});

test("reduced motion: nothing at all animates, from the top to the bottom of the page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  expect(await animations(page)).toEqual([]);
  await walk(page);
  expect(await animations(page)).toEqual([]);
});

// After every one-time animation has run, so axe sees the final text of the chat and the table.
for (const path of ["/", "/pt"]) {
  for (const scheme of ["dark", "light"] as const) {
    for (const width of [375, 1440]) {
      test(`axe after the whole walk: ${path} ${scheme} ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        if (scheme === "light") await page.addInitScript(() => localStorage.setItem("theme", "light"));
        await open(page, path);
        await walk(page);
        await intoView(page, "#easyboardgame figure");
        await intoView(page, "#easyboardgame table");
        await settled(page);
        await expect(page.locator("[data-reveal]")).toHaveCount(0);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
      });
    }
  }
}
