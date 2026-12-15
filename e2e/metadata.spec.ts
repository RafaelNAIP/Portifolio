import { test, expect } from "@playwright/test";

const DESCRIPTION =
  "Software engineer working with React, React Native, Next.js and AI products. Projects, experience and resume.";
const TITLE = "Rafael Mesquita | Software Engineer";

test("metadata", async ({ page, request }) => {
  await page.goto("/");
  const meta = (attr: string, name: string) =>
    page.locator(`head meta[${attr}="${name}"]`).first().getAttribute("content");

  await expect(page).toHaveTitle(TITLE);
  expect(await meta("name", "description")).toBe(DESCRIPTION);
  expect(await meta("property", "og:title")).toBe(TITLE);
  expect(await meta("property", "og:description")).toBe(DESCRIPTION);
  expect(await meta("name", "twitter:card")).toBe("summary_large_image");

  const image = await meta("property", "og:image");
  expect(image).toBeTruthy();
  const u = new URL(image!, "http://localhost:3210");
  const res = await request.get(u.pathname + u.search);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});
