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

test("the browser tab shows the yellow pawn, in both icon files", async ({ page }) => {
  await page.goto("/");
  const icons = await page.locator('head link[rel="icon"]').evaluateAll((nodes) =>
    nodes.map((n) => (n as HTMLLinkElement).href),
  );
  const paths = icons.map((href) => new URL(href).pathname).sort();
  expect(paths).toEqual(["/favicon.ico", "/icon.svg"]);

  for (const src of icons) {
    const colours = await page.evaluate(async (url) => {
      const image = new Image();
      image.src = url;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 32;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0, 32, 32);
      const at = (x: number, y: number) => Array.from(context.getImageData(x, y, 1, 1).data);
      return { head: at(16, 9), background: at(4, 16) };
    }, src);
    expect(colours, src).toEqual({ head: [255, 201, 60, 255], background: [29, 20, 64, 255] });
  }
});
