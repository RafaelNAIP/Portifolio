import { test, expect, type Page } from "@playwright/test";

const WIDTHS = [375, 768, 1024, 1440, 1920];
const TOL = 1;
const IDS = ["home", "easyboardgame", "projects", "experience", "skills", "education", "contact"];

// Every text rectangle inside each box must be inside the box.
async function textOutside(page: Page, selector: string) {
  return page.evaluate(
    ({ selector, tol }) => {
      const out: string[] = [];
      let boxes = 0;
      for (const el of Array.from(document.querySelectorAll(selector))) {
        boxes++;
        const box = el.getBoundingClientRect();
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        let n: Node | null;
        while ((n = walker.nextNode())) {
          if (!n.textContent?.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          for (const r of Array.from(range.getClientRects())) {
            if (!r.width && !r.height) continue;
            if (r.top < box.top - tol || r.bottom > box.bottom + tol || r.left < box.left - tol || r.right > box.right + tol)
              out.push(`${selector}: "${n.textContent.trim().slice(0, 30)}" outside its box`);
          }
        }
      }
      return { boxes, out };
    },
    { selector, tol: TOL },
  );
}

for (const [path, widths] of [["/", WIDTHS], ["/pt", [375, 768, 1440]]] as const) {
  for (const width of widths) {
    test.describe(`sections at ${width}px on ${path}`, () => {
      test.use({ viewport: { width, height: 900 } });
      test.beforeEach(async ({ page }) => {
        await page.goto(path);
        await page.waitForLoadState("load");
        await page.evaluate(() => document.fonts.ready);
      });

      test("text stays inside sections, articles, figure, table and footer", async ({ page }) => {
        for (const selector of ["main > section", "article", "figure", "table", "footer", "header"]) {
          const { boxes, out } = await textOutside(page, selector);
          expect(boxes, selector).toBeGreaterThan(0);
          expect(out).toEqual([]);
        }
      });

      test("sections follow each other without overlapping", async ({ page }) => {
        const rects = await page.evaluate(
          (ids) => ids.map((id) => {
            const r = document.getElementById(id)!.getBoundingClientRect();
            return { id, top: r.top + scrollY, bottom: r.bottom + scrollY };
          }),
          IDS,
        );
        for (let i = 1; i < rects.length; i++) {
          expect(rects[i - 1].bottom, `${rects[i - 1].id} then ${rects[i].id}`).toBeLessThanOrEqual(rects[i].top + TOL);
        }
        const footer = await page.locator("footer").boundingBox();
        const scrollTop = await page.evaluate(() => scrollY);
        expect(rects.at(-1)!.bottom).toBeLessThanOrEqual(footer!.y + scrollTop + TOL);
      });

      test("siblings never overlap inside the page", async ({ page }) => {
        const bad = await page.evaluate((tol) => {
          const out: string[] = [];
          const parents = Array.from(document.querySelectorAll("header, main, main *, footer")).filter(
            (p) => !(p instanceof SVGElement),
          );
          for (const p of parents) {
            const kids = Array.from(p.children).filter((k) => {
              if (k instanceof SVGElement) return false;
              const cs = getComputedStyle(k);
              if (cs.position === "absolute" || cs.position === "fixed" || cs.display === "none" || cs.display === "contents" || cs.display.startsWith("table-column")) return false;
              const r = k.getBoundingClientRect();
              return r.width > 0 && r.height > 0;
            });
            for (let i = 0; i < kids.length; i++) {
              for (let j = i + 1; j < kids.length; j++) {
                const a = kids[i].getBoundingClientRect();
                const b = kids[j].getBoundingClientRect();
                const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
                const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
                if (w > tol && h > tol) out.push(`${kids[i].tagName}.${kids[i].className.toString().slice(0, 30)} x ${kids[j].tagName}.${kids[j].className.toString().slice(0, 30)}`);
              }
            }
          }
          return out;
        }, TOL);
        expect(bad).toEqual([]);
      });

      test("no horizontal scroll and nothing wider than the screen", async ({ page }) => {
        const m = await page.evaluate(() => {
          const wide: string[] = [];
          for (const el of Array.from(document.querySelectorAll("body *"))) {
            if (el instanceof SVGElement && el.closest("svg") !== el) continue;
            const r = el.getBoundingClientRect();
            if (r.width && r.right > document.documentElement.clientWidth + 1 && !el.closest("[data-scroll-x]"))
              wide.push(`${el.tagName}.${el.className.toString().slice(0, 40)} right=${Math.round(r.right)}`);
          }
          return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, wide };
        });
        expect(m.sw).toBeLessThanOrEqual(m.cw);
        expect(m.wide).toEqual([]);
      });

      test("the hero shows the title, both links and the board on the first screen", async ({ page }) => {
        const vh = 900;
        for (const sel of ["#home h1", "#home a[href='#easyboardgame']", "#home a[download]", "#home [data-board]"]) {
          const b = await page.locator(sel).boundingBox();
          expect(b, sel).not.toBeNull();
          expect(b!.y, sel).toBeLessThan(vh);
        }
      });

      test("links and buttons are at least 44px tall", async ({ page }) => {
        const small = await page.evaluate(() =>
          Array.from(document.querySelectorAll("a, button"))
            .filter((el) => !el.matches("[data-skip]") && getComputedStyle(el).display !== "inline")
            .map((el) => ({ el, r: el.getBoundingClientRect() }))
            .filter(({ r }) => r.width > 0 && r.height < 44 - 0.5)
            .map(({ el, r }) => `${el.textContent?.trim().slice(0, 20) || el.getAttribute("aria-label")} ${Math.round(r.height)}px`),
        );
        expect(small).toEqual([]);
      });
    });
  }
}

test("profile photo is round", async ({ page }) => {
  await page.goto("/");
  const b = await page.getByAltText("Rafael Mesquita - Profile Photo").boundingBox();
  expect(b).not.toBeNull();
  expect(Math.abs(b!.width - b!.height)).toBeLessThanOrEqual(TOL);
});
