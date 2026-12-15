import { test, expect } from "@playwright/test";

const meta = (page: import("@playwright/test").Page, attr: string, name: string) =>
  page.locator(`head meta[${attr}="${name}"]`).first().getAttribute("content");

test("English is the default on /", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  expect(await page.locator("main h2").allTextContents()).toEqual([
    "EasyBoardGame", "Other projects", "Experience", "Skills", "Education", "Contact",
  ]);
  await expect(page).toHaveTitle("Rafael Mesquita | Software Engineer");
});

test("/en redirects to /", async ({ page }) => {
  await page.goto("/en");
  expect(new URL(page.url()).pathname).toBe("/");
});

test("Portuguese lives on /pt with lang, title and description", async ({ page }) => {
  await page.goto("/pt");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  expect(await page.locator("main h2").allTextContents()).toEqual([
    "EasyBoardGame", "Outros projetos", "Experiência", "Habilidades", "Formação", "Contato",
  ]);
  const title = await page.title();
  expect(title).toContain("Rafael Mesquita");
  expect(title).not.toBe("Rafael Mesquita | Software Engineer");
  const en = "Software engineer working with React, React Native, Next.js and AI products. Projects, experience and resume.";
  const description = await meta(page, "name", "description");
  expect(description).toBeTruthy();
  expect(description).not.toBe(en);
  expect(await meta(page, "property", "og:title")).toBe(title);
  expect(await meta(page, "property", "og:locale")).toBe("pt_BR");
});

test("/pt keeps facts: dates, links and photo", async ({ page }) => {
  await page.goto("/pt");
  const text = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  expect(text).toContain("Jan 2026 - Atual");
  expect(text).toContain("Jul 2023 - Jan 2026");
  expect(text).toContain("Out 2021 - Jul 2023");
  expect(text).toContain("Set 2020 - Out 2021");
  await expect(page.locator("header").getByRole("link", { name: /^github$/i })).toHaveAttribute("href", "https://github.com/RafaelNAIP");
  await expect(page.getByRole("link", { name: "EasyBoardGame: ao vivo" })).toHaveAttribute(
    "href",
    "https://easyboardgamevercelapp.vercel.app/en",
  );
  await expect(page.getByAltText("Rafael Mesquita - Foto de perfil")).toHaveCount(1);
});

test("each page links to the other language, with hreflang alternates", async ({ page }) => {
  await page.goto("/");
  const toPt = page.locator('header a[hreflang="pt-BR"]');
  await expect(toPt).toHaveAttribute("href", "/pt");
  await page.goto("/pt");
  await expect(page.locator('header a[hreflang="en"]')).toHaveAttribute("href", "/");
  await expect(page.locator('head link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1);
  await expect(page.locator('head link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
});

test("/pt og:image works", async ({ page, request }) => {
  const response = await page.goto("/pt");
  expect(response!.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  const image = await meta(page, "property", "og:image");
  expect(image).toBeTruthy();
  const u = new URL(image!, "http://localhost:3210");
  const res = await request.get(u.pathname + u.search);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});
