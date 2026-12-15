import { test, expect, type Locator, type Page } from "@playwright/test";

const WIDTHS = [375, 768, 1024, 1440, 1920];
const TOL = 1;

const aboutCard = (page: Page) =>
  page.locator("div.border.rounded-md").filter({ hasText: "I am a software engineer" });
const experienceCard = (page: Page, company: string) =>
  page
    .locator("div.border.rounded-md")
    .filter({ has: page.getByRole("heading", { level: 3 }), hasText: company });
const projectCard = (page: Page, title: string) =>
  page.locator("div.rounded-xl").filter({ hasText: title });

const COMPANIES = ["QAT Global", "Supero", "Elev"];
const PROJECTS = ["React Tower Defense Game", "B2B Multi-Tenant Monorepo", "EasyBoardGame"];

// Returns the bounding rect of the element and the rect of every text node inside it.
async function textRectsOutside(card: Locator) {
  return card.evaluate((el, tol) => {
    const box = el.getBoundingClientRect();
    const bad: string[] = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    let count = 0;
    while ((n = walker.nextNode())) {
      if (!n.textContent || !n.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const r of Array.from(range.getClientRects())) {
        if (r.width === 0 && r.height === 0) continue;
        count++;
        if (
          r.top < box.top - tol ||
          r.bottom > box.bottom + tol ||
          r.left < box.left - tol ||
          r.right > box.right + tol
        ) {
          bad.push(`"${n.textContent.trim().slice(0, 30)}" bottom ${r.bottom} vs card bottom ${box.bottom}`);
        }
      }
    }
    return { count, bad };
  }, TOL);
}

async function rect(l: Locator) {
  const b = await l.first().boundingBox();
  if (!b) throw new Error("element has no box");
  return { top: b.y, bottom: b.y + b.height };
}

for (const width of WIDTHS) {
  test.describe(`layout at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    test.beforeEach(async ({ page }) => {
      await page.goto("/");
      await page.waitForLoadState("load");
    });

    test("About text is inside its card", async ({ page }) => {
      const { count, bad } = await textRectsOutside(aboutCard(page));
      expect(count).toBeGreaterThan(0);
      expect(bad).toEqual([]);
    });

    test("experience cards contain all their text", async ({ page }) => {
      for (const c of COMPANIES) {
        const { count, bad } = await textRectsOutside(experienceCard(page, c));
        expect(count, c).toBeGreaterThan(0);
        expect(bad, c).toEqual([]);
      }
    });

    test("project cards contain all their text", async ({ page }) => {
      for (const t of PROJECTS) {
        const { count, bad } = await textRectsOutside(projectCard(page, t));
        expect(count, t).toBeGreaterThan(0);
        expect(bad, t).toEqual([]);
      }
    });

    test("consecutive sections do not overlap", async ({ page }) => {
      const about = await rect(aboutCard(page));
      const expHeading = await rect(page.getByRole("heading", { level: 2, name: "Experience", exact: true }));
      expect(about.bottom).toBeLessThanOrEqual(expHeading.top);

      const lastExp = await rect(experienceCard(page, "Elev"));
      const projHeading = await rect(page.getByRole("heading", { level: 2, name: /^Projects?$/ }));
      expect(lastExp.bottom).toBeLessThanOrEqual(projHeading.top);

      const footer = await rect(page.locator("footer"));
      for (const t of PROJECTS) {
        const p = await rect(projectCard(page, t));
        expect(p.bottom, t).toBeLessThanOrEqual(footer.top);
      }
    });

    test("no horizontal overflow", async ({ page }) => {
      const m = await page.evaluate(() => ({
        sw: document.documentElement.scrollWidth,
        cw: document.documentElement.clientWidth,
      }));
      expect(m.sw).toBeLessThanOrEqual(m.cw);
    });

    test("profile photo is round (width equals height)", async ({ page }) => {
      const b = await page.getByAltText("Rafael Mesquita - Profile Photo").boundingBox();
      expect(b).not.toBeNull();
      expect(Math.abs(b!.width - b!.height)).toBeLessThanOrEqual(TOL);
    });
  });
}
