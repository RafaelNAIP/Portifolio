import { test, expect } from "@playwright/test";

const SITE = "https://rafaelmesquita.vercel.app";

for (const path of ["/", "/pt"]) {
  test(`${path}: canonical and language alternates are absolute URLs of the public site`, async ({ page }) => {
    const response = await page.goto(path);
    const href = (selector: string) =>
      page.locator(selector).evaluateAll((nodes) => nodes.map((n) => new URL(n.getAttribute("href")!).href));

    expect(await href('head link[rel="canonical"]')).toEqual([new URL(path, SITE).href]);
    expect(await href('head link[hreflang="en"]')).toEqual([`${SITE}/`]);
    expect(await href('head link[hreflang="pt-BR"]')).toEqual([`${SITE}/pt`]);
    expect(await href('head link[hreflang="x-default"]')).toEqual([`${SITE}/`]);
    // One source of truth: the Link header used to declare a second set, with "pt" instead of "pt-BR".
    expect(response!.headers()["link"] ?? "").not.toContain("hreflang");
  });

  test(`${path}: the language link is named after the text it shows`, async ({ page }) => {
    await page.goto(path);
    const link = page.locator("header a[hreflang]");
    const shown = (await link.innerText()).trim();
    await expect(link).toHaveAccessibleName(new RegExp(`^${shown}\\b`));
  });
}
