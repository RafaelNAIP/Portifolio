import { test, expect, type Page } from "@playwright/test";

const experienceCard = (page: Page, company: string) =>
  page.locator("#experience").getByRole("article").filter({ hasText: company });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Tower Defense tags and description", async ({ page }) => {
  const card = page.getByRole("article", { name: "React Tower Defense Game", exact: true });
  const tags = await card.getByRole("listitem").allTextContents();
  expect(tags).toEqual(["React", "TypeScript", "Vite", "Zustand", "Vitest", "Tailwind CSS"]);
  const desc = await card.locator("p").first().innerText();
  expect(desc).not.toMatch(/next/i);
  expect(desc).toBe(
    "A tower defense game built with React and TypeScript, with keyboard controls and reduced motion support",
  );
});

for (const [company, dates] of [
  ["Ilia", "Jan 2026 - Present"],
  ["QAT Global", "Jul 2023 - Jan 2026"],
  ["Supero", "Oct 2021 - Jul 2023"],
  ["Elev", "Sep 2020 - Oct 2021"],
] as const) {
  test(`${company} dates`, async ({ page }) => {
    await expect(experienceCard(page, company).getByText(dates, { exact: true })).toHaveCount(1);
  });
}

test("Home says six years", async ({ page }) => {
  const text = (await page.locator("#home").innerText()).replace(/\s+/g, " ");
  expect(text).toContain("Over six years");
  expect(text).not.toContain("five years");
});

test("projects heading", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 2, name: "Other projects", exact: true })).toHaveCount(1);
});
