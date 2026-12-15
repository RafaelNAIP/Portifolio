import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const path of ["/", "/pt"]) {
  for (const scheme of ["dark", "light"] as const) {
    for (const width of [375, 1440]) {
      test(`axe: ${path} ${scheme === "dark" ? "Noite" : "Dia"} at ${width}px`, async ({ browser }) => {
        // The site opens in Noite; Dia is the saved choice of the button.
        const context = await browser.newContext({ colorScheme: scheme, viewport: { width, height: 900 } });
        const page = await context.newPage();
        if (scheme === "light") await page.addInitScript(() => localStorage.setItem("theme", "light"));
        await page.goto(path);
        await page.waitForLoadState("load");
        expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(
          scheme === "dark" ? "rgb(29, 20, 64)" : "rgb(246, 243, 255)",
        );
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"]).analyze();
        expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
        await context.close();
      });
    }
  }
}
