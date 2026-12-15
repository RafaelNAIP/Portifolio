import { test, expect } from "@playwright/test";

const WIDTHS = [375, 768, 1024, 1440, 1920];
const TOL = 1;
// Text inside containers, overlaps and sections: see layout-sections.spec.ts.

for (const width of WIDTHS) {
  test.describe(`layout at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });
    test.beforeEach(async ({ page }) => {
      await page.goto("/");
      await page.waitForLoadState("load");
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
