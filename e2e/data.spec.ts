import { test, expect, type Page } from "@playwright/test";

const experienceCard = (page: Page, company: string) =>
  page
    .locator("div.border.rounded-md")
    .filter({ has: page.getByRole("heading", { level: 3 }), hasText: company });

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("Tower Defense tags and description", async ({ page }) => {
  const card = page.locator("div.rounded-xl").filter({ hasText: "React Tower Defense Game" });
  const tags = await card.locator("div.rounded-md p").allTextContents();
  expect(tags).toEqual(["React", "TypeScript", "Vite", "Zustand", "Vitest", "Tailwind CSS"]);
  const desc = await card.locator("p").nth(1).innerText();
  expect(desc).not.toMatch(/next/i);
  expect(desc).toBe(
    "A tower defense game built with React and TypeScript, with keyboard controls and reduced motion support",
  );
});

for (const [company, dates] of [
  ["QAT Global", "Jul 2023 - Present"],
  ["Supero", "Oct 2021 - Jul 2023"],
  ["Elev", "Sep 2020 - Oct 2021"],
] as const) {
  test(`${company} dates`, async ({ page }) => {
    await expect(experienceCard(page, company).getByText(dates, { exact: true })).toHaveCount(1);
  });
}

test("About says six years", async ({ page }) => {
  const text = (await page.locator("div.border.rounded-md").filter({ hasText: "I am a software engineer" }).innerText()).replace(/\s+/g, " ");
  expect(text).toContain("Over the past six years");
  expect(text).not.toContain("five years");
});

test("projects heading", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 2, name: "Projects", exact: true })).toHaveCount(1);
});
