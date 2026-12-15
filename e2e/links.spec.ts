import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("header links are real anchors with names", async ({ page }) => {
  const linkedin = page.locator("header").getByRole("link", { name: /linkedin/i });
  await expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/rafael-mesquita-9b8798193/");
  const github = page.locator("header").getByRole("link", { name: /^github$/i });
  await expect(github).toHaveAttribute("href", "https://github.com/RafaelNAIP");
  const resume = page.getByRole("link", { name: /resume/i });
  await expect(resume).toHaveAttribute("href", "/Rafael_Mesquita_Resume_EN.pdf");
  await expect(resume).toHaveAttribute("download", "Rafael_Mesquita_Resume_EN.pdf");
  expect(await resume.evaluate((e) => e.tagName)).toBe("A");
});

const PROJECTS = [
  {
    title: "React Tower Defense Game",
    live: "https://react-tower-defense-game.vercel.app",
    code: "https://github.com/RafaelNAIP/React-Tower-Defense-Game",
  },
  {
    title: "B2B Multi-Tenant Monorepo",
    live: "https://monorepo-b2-b-multi-tenant.vercel.app",
    code: "https://github.com/RafaelNAIP/Monorepo-B2B-Multi-Tenant",
  },
  {
    title: "EasyBoardGame",
    live: "https://easyboardgamevercelapp.vercel.app/en",
    code: "https://github.com/RafaelNAIP/EasyBoardGame",
  },
];

for (const p of PROJECTS) {
  for (const kind of ["live", "code"] as const) {
    test(`${p.title}: ${kind} link`, async ({ page }) => {
      const link = page.getByRole("link", { name: `${p.title}: ${kind}`, exact: true });
      await expect(link).toHaveCount(1);
      await expect(link).toHaveAttribute("href", p[kind]);
      expect(await link.evaluate((e) => e.tagName)).toBe("A");
      expect((await link.innerText()).toLowerCase()).toContain(kind);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
      await expect(link).toHaveAttribute("rel", /noreferrer/);
    });
  }
}

test("header external links open safely", async ({ page }) => {
  for (const re of [/linkedin/i, /^github$/i]) {
    const l = page.locator("header").getByRole("link", { name: re });
    await expect(l).toHaveAttribute("target", "_blank");
    await expect(l).toHaveAttribute("rel", /noopener/);
    await expect(l).toHaveAttribute("rel", /noreferrer/);
  }
});

test("no href contains _vercel_share", async ({ page }) => {
  const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(hrefs.length).toBeGreaterThan(0);
  expect(hrefs.filter((h) => h!.includes("_vercel_share"))).toEqual([]);
});

test("resume PDFs are served and the old path redirects to the English one", async ({ request, page }) => {
  for (const f of ["/Rafael_Mesquita_Resume_EN.pdf", "/Rafael_Mesquita_CV_PT.pdf"]) {
    const res = await request.get(f);
    expect(res.status(), f).toBe(200);
    expect(res.headers()["content-type"], f).toContain("application/pdf");
  }
  const old = await request.get("/CV_Rafael_Mesquita.pdf", { maxRedirects: 0 });
  expect(old.status()).toBe(308);
  expect(old.headers()["location"]).toContain("/Rafael_Mesquita_Resume_EN.pdf");
  await page.goto("/pt");
  const pt = page.getByRole("link", { name: /baixar currículo/i });
  await expect(pt).toHaveAttribute("href", "/Rafael_Mesquita_CV_PT.pdf");
  await expect(pt).toHaveAttribute("download", "Rafael_Mesquita_CV_PT.pdf");
});
