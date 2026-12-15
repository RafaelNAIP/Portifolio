import { test, expect, type Page } from "@playwright/test";

const IDS = ["home", "easyboardgame", "projects", "experience", "skills", "education", "contact"];
const NAMES = {
  "/": ["Home", "EasyBoardGame", "Other projects", "Experience", "Skills", "Education", "Contact"],
  "/pt": ["Início", "EasyBoardGame", "Outros projetos", "Experiência", "Habilidades", "Formação", "Contato"],
};
const LABEL = { "/": "Page sections", "/pt": "Seções da página" };
const NARROW = [375, 768, 1024];
const WIDE = [1280, 1440, 1920];
const trail = (page: Page) => page.locator("nav[data-trail]");
const links = (page: Page) => trail(page).getByRole("link");
const currentHref = (page: Page) =>
  trail(page).locator("a[aria-current]").evaluateAll((els) => els.map((e) => e.getAttribute("href")).join(","));

/** Index of the house the pawn is drawn on (its center inside the link), or -1. */
const pawnHouse = (page: Page) =>
  page.evaluate(() => {
    const p = document.querySelector("[data-trail-pawn]")!.getBoundingClientRect();
    const x = p.x + p.width / 2;
    const y = p.y + p.height / 2;
    return Array.from(document.querySelectorAll("nav[data-trail] a")).findIndex((a) => {
      const r = a.getBoundingClientRect();
      return x > r.left && x < r.right && y > r.top && y < r.bottom;
    });
  });

async function onHouse(page: Page, i: number) {
  await expect.poll(() => currentHref(page), { message: `aria-current on ${IDS[i]}` }).toBe(`#${IDS[i]}`);
  await expect.poll(() => pawnHouse(page), { message: `pawn on ${IDS[i]}` }).toBe(i);
}

/** Scrolls without easing and lets the scroll handler run. */
const scrollTo = (page: Page, y: number) =>
  page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, y);

async function open(page: Page, path = "/") {
  await page.goto(path);
  await page.waitForLoadState("load");
  await page.evaluate(() => document.fonts.ready);
  await expect(trail(page).locator("a[aria-current]")).toHaveCount(1); // hydrated
}

for (const path of ["/", "/pt"] as const) {
  test(`trail: a named nav with one link per section (${path})`, async ({ page }) => {
    await open(page, path);
    await expect(page.getByRole("navigation", { name: LABEL[path], exact: true })).toHaveCount(1);
    await expect(links(page)).toHaveCount(7);
    for (const [i, name] of NAMES[path].entries()) {
      await expect(links(page).nth(i)).toHaveAccessibleName(name);
      await expect(links(page).nth(i)).toHaveAttribute("href", `#${IDS[i]}`);
    }
    await onHouse(page, 0);
  });
}

test("the career house of the trail is the pink one", async ({ page }) => {
  await open(page);
  const house = links(page).nth(3).locator("[data-milestone]");
  await expect(house).toHaveCount(1);
  expect(await house.evaluate((el) => getComputedStyle(el).borderTopColor)).toBe("rgb(255, 107, 154)");
});

for (const [width, height] of [[375, 812], [1024, 700], [1280, 800], [1440, 900], [1920, 1200]]) {
  test.describe(`trail at ${width}x${height}`, () => {
    test.use({ viewport: { width, height } });

    test("scrolling walks the pawn through every house and reaches the last one", async ({ page }) => {
      await open(page);
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      const seen = ["#home"];
      for (let y = 0; y < max + 60; y += 60) {
        await scrollTo(page, Math.min(y, max));
        const now = await currentHref(page);
        if (now !== seen.at(-1)) seen.push(now);
      }
      expect(seen).toEqual(IDS.map((id) => `#${id}`));
      await onHouse(page, 6);
      await scrollTo(page, 0);
      await onHouse(page, 0);
    });

    test("clicking a house goes to its section and puts the pawn there", async ({ page }) => {
      await open(page);
      for (const i of [1, 4, 5, 6, 2, 3, 0]) {
        await links(page).nth(i).click();
        await onHouse(page, i);
        await expect(page.locator(`#${IDS[i]}`).locator("h1, h2").first()).toBeInViewport();
      }
    });

    test("every house is a target of at least 44px", async ({ page }) => {
      await open(page);
      for (const link of await links(page).all()) {
        const box = (await link.boundingBox())!;
        expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(43.5);
      }
    });
  });
}

test("after clicking, scrolling by hand takes the pawn along again", async ({ page }) => {
  await open(page);
  await links(page).nth(5).click(); // education: near the end, the page cannot bring it to the top
  await onHouse(page, 5);
  await page.mouse.move(400, 400);
  await expect
    .poll(async () => {
      await page.mouse.wheel(0, 2000);
      return currentHref(page);
    })
    .toBe("#contact");
  await scrollTo(page, 0);
  await onHouse(page, 0);
});

test("other anchors on the page move the pawn too, and so does a direct link", async ({ page }) => {
  await open(page);
  await page.locator("#home").getByRole("link", { name: "See the projects" }).click();
  await onHouse(page, 1);
  await open(page, "/#education");
  await onHouse(page, 5);
  await open(page, "/pt#skills");
  await onHouse(page, 4);
});

test("keyboard: the houses are tabbed in order, show focus, and Enter goes there", async ({ page }) => {
  await open(page);
  await links(page).first().focus();
  await page.keyboard.press("Shift+Tab");
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press("Tab");
    await expect(links(page).nth(i)).toBeFocused();
    expect(await links(page).nth(i).evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe("none");
  }
  await links(page).nth(3).focus();
  await page.keyboard.press("Enter");
  await onHouse(page, 3);
});

test("keyboard: the skip link jumps past the trail", async ({ page }) => {
  await open(page);
  await page.keyboard.press("Tab"); // skip link
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest("main")))).toBe(true);
});

for (const width of NARROW) {
  test.describe(`top bar at ${width}px`, () => {
    test.use({ viewport: { width, height: 800 } });

    test("a row that sticks to the top, without covering the header at rest", async ({ page }) => {
      await open(page);
      const boxes = await Promise.all((await links(page).all()).map((l) => l.boundingBox()));
      for (const b of boxes) expect(Math.abs(b!.y - boxes[0]!.y)).toBeLessThanOrEqual(1);
      const header = (await page.locator("header").boundingBox())!;
      const nav = (await trail(page).boundingBox())!;
      expect(nav.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
      expect(nav.height).toBeLessThanOrEqual(46);
      await scrollTo(page, 2000);
      expect((await trail(page).boundingBox())!.y).toBeCloseTo(0, 0);
    });

    test("an anchor never leaves the section title under the bar", async ({ page }) => {
      await open(page);
      for (const i of [1, 2, 3, 4, 5, 6]) {
        await links(page).nth(i).click();
        await onHouse(page, i);
        await expect
          .poll(async () => {
            const title = (await page.locator(`#${IDS[i]} h2`).boundingBox())!;
            const nav = (await trail(page).boundingBox())!;
            return title.y >= nav.y + nav.height;
          })
          .toBe(true);
      }
    });

    test("tabbing through the page never focuses something hidden under the bar", async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await open(page);
      for (let i = 0; i < 40; i++) {
        await page.keyboard.press("Tab");
        const covered = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body || el.closest("nav[data-trail]") || el.closest("header")) return "";
          const r = el.getBoundingClientRect();
          const n = document.querySelector("nav[data-trail]")!.getBoundingClientRect();
          return r.top < n.bottom && r.bottom > n.top ? el.outerHTML.slice(0, 80) : "";
        });
        expect(covered).toBe("");
      }
    });
  });
}

for (const width of WIDE) {
  for (const path of ["/", "/pt"] as const) {
    test(`side rail at ${width}px covers nothing, anywhere on the page (${path})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await open(page, path);
      const boxes = await Promise.all((await links(page).all()).map((l) => l.boundingBox()));
      for (const b of boxes) expect(Math.abs(b!.x - boxes[0]!.x)).toBeLessThanOrEqual(1); // a column
      expect(await trail(page).evaluate((el) => getComputedStyle(el).position)).toBe("fixed");
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      for (let y = 0; y < max + 400; y += 400) {
        await scrollTo(page, Math.min(y, max));
        const hit = await page.evaluate(() => {
          const n = document.querySelector("nav[data-trail]")!.getBoundingClientRect();
          const out: string[] = [];
          const touches = (r: DOMRect) => r.width > 0 && r.left < n.right && r.right > n.left && r.top < n.bottom && r.bottom > n.top;
          const scope = "header, main, footer";
          for (const root of Array.from(document.querySelectorAll(scope))) {
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            let t: Node | null;
            while ((t = walker.nextNode())) {
              if (!t.textContent?.trim()) continue;
              const range = document.createRange();
              range.selectNodeContents(t);
              if (Array.from(range.getClientRects()).some(touches)) out.push(t.textContent.trim().slice(0, 30));
            }
            for (const el of Array.from(root.querySelectorAll("a, button, img, svg, table, figure, article"))) {
              if (touches(el.getBoundingClientRect())) out.push(el.tagName);
            }
          }
          return out;
        });
        expect(hit, `scrollY ${y}`).toEqual([]);
      }
    });
  }
}

test("reduced motion: the pawn is just there, and anchors jump", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  expect(await page.locator("[data-trail-pawn]").evaluate((el) => getComputedStyle(el).transitionDuration)).toBe("0s");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  await links(page).nth(3).click();
  // No polling: the page must already be there.
  const top = await page.locator("#experience").evaluate((el) => el.getBoundingClientRect().top);
  expect(Math.abs(top)).toBeLessThanOrEqual(80);
  await onHouse(page, 3);
});

test("with motion, the pawn slides with transform only", async ({ page }) => {
  await open(page);
  await links(page).nth(2).click();
  await onHouse(page, 2);
  const t = await page.locator("[data-trail-pawn]").evaluate((el) => {
    const cs = getComputedStyle(el);
    return { property: cs.transitionProperty, duration: parseFloat(cs.transitionDuration) };
  });
  expect(t.property).toBe("transform");
  expect(t.duration).toBeGreaterThan(0);
});

for (const width of [375, 1440]) {
  test(`without JavaScript the trail is still a set of links, with no misleading pawn (${width}px)`, async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(links(page)).toHaveCount(7);
    await expect(trail(page).locator("a[aria-current]")).toHaveCount(0);
    await expect(page.locator("[data-trail-pawn]")).toBeHidden();
    await links(page).nth(4).click();
    await expect(page.locator("#skills h2")).toBeInViewport();
    await ctx.close();
  });
}
