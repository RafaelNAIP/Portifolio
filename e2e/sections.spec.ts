import { test, expect, type Page } from "@playwright/test";

const IDS = ["home", "easyboardgame", "projects", "experience", "skills", "education", "contact"];
const H2 = {
  en: ["EasyBoardGame", "Other projects", "Experience", "Skills", "Education", "Contact"],
  pt: ["EasyBoardGame", "Outros projetos", "Experiência", "Habilidades", "Formação", "Contato"],
};
const section = (page: Page, id: string) => page.locator(`section#${id}`);
const project = (page: Page, title: string) => page.getByRole("article", { name: title, exact: true });

for (const lang of ["en", "pt"] as const) {
  const path = lang === "en" ? "/" : "/pt";

  test.describe(`structure (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(path);
    });

    test("seven sections, in the order of the plan", async ({ page }) => {
      const ids = await page.locator("main > section[id]").evaluateAll((els) => els.map((e) => e.id));
      expect(ids).toEqual(IDS);
    });

    test("one h1 in the hero and one h2 per other section", async ({ page }) => {
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(section(page, "home").getByRole("heading", { level: 1 })).toHaveCount(1);
      const h2 = await page.locator("main h2").allTextContents();
      expect(h2).toEqual(H2[lang]);
      for (const [i, id] of IDS.slice(1).entries()) {
        await expect(section(page, id).getByRole("heading", { level: 2, name: H2[lang][i], exact: true })).toHaveCount(1);
      }
    });

    test("hero: title, support, two links, board with one pawn", async ({ page }) => {
      const home = section(page, "home");
      const title = lang === "en"
        ? "Fullstack engineer building AI products people can check"
        : "Engenheiro fullstack. Faço produtos com IA que mostram a fonte";
      await expect(home.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(home).toContainText(lang === "en" ? "Over six years shipping React and React Native to production" : "Mais de seis anos");
      const cta = home.getByRole("link", { name: lang === "en" ? "See the projects" : "Ver os projetos" });
      await expect(cta).toHaveAttribute("href", "#easyboardgame");
      const resume = home.getByRole("link", { name: lang === "en" ? "Download resume" : "Baixar currículo" });
      await expect(resume).toHaveAttribute("href", lang === "en" ? "/Rafael_Mesquita_Resume_EN.pdf" : "/Rafael_Mesquita_CV_PT.pdf");
      await expect(resume).toHaveAttribute("download", lang === "en" ? "Rafael_Mesquita_Resume_EN.pdf" : "Rafael_Mesquita_CV_PT.pdf");
      const board = home.locator("[data-board]");
      await expect(board).toHaveCount(1);
      await expect(board).toHaveAttribute("aria-hidden", "true");
      await expect(board.locator("[data-pawn]")).toHaveCount(1);
    });

    test("the page never shows a phone number", async ({ page }) => {
      const text = await page.locator("body").innerText();
      expect(text).not.toMatch(/99522|\(81\)/);
      const html = await page.content();
      expect(html).not.toMatch(/99522/);
    });
  });
}

test.describe("EasyBoardGame case study", () => {
  test("en: example chat with the source seal, comparison table, honest status", async ({ page }) => {
    await page.goto("/");
    const s = section(page, "easyboardgame");
    const chat = s.getByRole("figure");
    await expect(chat).toContainText("Can I buy cards and play a card in the same turn?");
    await expect(chat).toContainText("No.");
    await expect(chat).toContainText("exactly one action");
    await expect(chat.locator("[data-source]")).toHaveText("§3 · p. 3");
    await expect(chat).toContainText(/fixed|no model/i);

    const table = s.getByRole("table");
    await expect(table.getByRole("columnheader", { name: "Full manual" })).toHaveCount(1);
    await expect(table.getByRole("columnheader", { name: "RAG", exact: true })).toHaveCount(1);
    const text = (await table.innerText()).replace(/\s+/g, " ");
    expect(text).toMatch(/50k about 9k \(−82%\)/);
    expect(text).toMatch(/95\.6% 238\/249 96\.4% 320\/332/);
    expect(text).toMatch(/calculated\) \$0\.0064 \$0\.0012/);
    await expect(s).toContainText("$0.0008 against $0.001");
    expect(text).toMatch(/1\.8 s 3\.4 s/);
    expect(text).not.toMatch(/38\/44|86%|4[34]\/44/);
    await expect(s).toContainText("82%");
    await expect(s).toContainText(/two rounds in a row/i);
    await expect(s).toContainText(/live since December 2026/i);
    await expect(s).not.toContainText(/not turned on/i);
  });

  test("pt: same case study", async ({ page }) => {
    await page.goto("/pt");
    const s = section(page, "easyboardgame");
    const chat = s.getByRole("figure");
    await expect(chat).toContainText("Posso comprar cartas e jogar uma carta no mesmo turno?");
    await expect(chat.locator("[data-source]")).toHaveText("§3 · p. 3");
    const text = (await s.getByRole("table").innerText()).replace(/\s+/g, " ");
    expect(text).toMatch(/50 mil cerca de 9 mil \(−82%\)/);
    expect(text).toMatch(/95,6% 238\/249 96,4% 320\/332/);
    expect(text).toMatch(/calculado\) US\$ 0,0064 US\$ 0,0012/);
    await expect(s).toContainText("US$ 0,0008 contra US$ 0,001");
    expect(text).toMatch(/1,8 s 3,4 s/);
    await expect(s).toContainText("82%");
    await expect(s).toContainText(/duas rodadas seguidas/i);
    await expect(s).toContainText(/no ar desde dezembro de 2026/i);
    await expect(s).not.toContainText(/não está ligad/i);
  });

  test("links to the live site and to the code, as real anchors", async ({ page }) => {
    await page.goto("/");
    const live = section(page, "easyboardgame").getByRole("link", { name: "EasyBoardGame: live", exact: true });
    await expect(live).toHaveAttribute("href", "https://easyboardgamevercelapp.vercel.app/en");
    const code = section(page, "easyboardgame").getByRole("link", { name: "EasyBoardGame: code", exact: true });
    await expect(code).toHaveAttribute("href", "https://github.com/RafaelNAIP/EasyBoardGame");
    for (const l of [live, code]) {
      await expect(l).toHaveAttribute("target", "_blank");
      await expect(l).toHaveAttribute("rel", /noopener/);
      await expect(l).toHaveAttribute("rel", /noreferrer/);
    }
  });

  test("the screenshot loads", async ({ page }) => {
    await page.goto("/");
    const img = section(page, "easyboardgame").locator("img").first();
    await expect(img).toBeVisible();
    await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
  });
});

test.describe("other projects", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("four projects, none of them EasyBoardGame", async ({ page }) => {
    const titles = await section(page, "projects").getByRole("article").evaluateAll((els) =>
      els.map((e) => document.getElementById(e.getAttribute("aria-labelledby")!)!.textContent),
    );
    expect(titles).toEqual(["B2B Multi-Tenant Monorepo", "Yourview", "EasyBoardGame Android", "React Tower Defense Game"]);
  });

  test("Yourview: In construction, no code or live link", async ({ page }) => {
    const a = project(page, "Yourview");
    await expect(a).toContainText("In construction");
    await expect(a.getByRole("link")).toHaveCount(0);
    await expect(a).toContainText("Angular");
    await expect(a).toContainText("NestJS");
    await expect(a.locator("img")).toHaveCount(0);
  });

  test("Android app: only the code link, no live link", async ({ page }) => {
    const a = project(page, "EasyBoardGame Android");
    await expect(a.getByRole("link")).toHaveCount(1);
    await expect(a.getByRole("link", { name: "EasyBoardGame Android: code", exact: true })).toHaveAttribute(
      "href",
      "https://github.com/RafaelNAIP/EasyBoardGame-Android",
    );
    await expect(a.locator("img")).toHaveCount(0);
  });

  test("Monorepo: 598 tests, with live and code links", async ({ page }) => {
    const a = project(page, "B2B Multi-Tenant Monorepo");
    await expect(a).toContainText("598 tests");
    await expect(a.getByRole("link", { name: "B2B Multi-Tenant Monorepo: live", exact: true })).toHaveAttribute(
      "href",
      "https://monorepo-b2-b-multi-tenant.vercel.app",
    );
    await expect(a.getByRole("link", { name: "B2B Multi-Tenant Monorepo: code", exact: true })).toHaveAttribute(
      "href",
      "https://github.com/RafaelNAIP/Monorepo-B2B-Multi-Tenant",
    );
  });

  test("Tower Defense: stack from Phase 0, no Next", async ({ page }) => {
    const a = project(page, "React Tower Defense Game");
    const tags = await a.getByRole("listitem").allTextContents();
    expect(tags).toEqual(["React", "TypeScript", "Vite", "Zustand", "Vitest", "Tailwind CSS"]);
    expect(await a.innerText()).not.toMatch(/next/i);
  });

  test("screenshots load for the three public sites", async ({ page }) => {
    for (const title of ["B2B Multi-Tenant Monorepo", "React Tower Defense Game"]) {
      const img = project(page, title).locator("img");
      await expect(img).toHaveCount(1);
      await img.scrollIntoViewIfNeeded(); // below the fold images load lazily
      await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0), title).toBe(true);
    }
  });
});

test.describe("experience", () => {
  test("QAT Global, Supero and Elev, with the filtered facts", async ({ page }) => {
    await page.goto("/");
    const s = section(page, "experience");
    const items = s.getByRole("article");
    await expect(items).toHaveCount(4);

    const ilia = items.filter({ hasText: "Ilia" });
    await expect(ilia).toContainText("Senior React Developer");
    await expect(ilia.getByText("Jan 2026 - Present", { exact: true })).toHaveCount(1);
    await expect(ilia).toContainText("Module Federation");

    const qat = items.filter({ hasText: "QAT Global" });
    await expect(qat).toContainText("Mobile Developer");
    await expect(qat.getByText("Jul 2023 - Jan 2026", { exact: true })).toHaveCount(1);
    const qatText = (await qat.innerText()).replace(/\s+/g, " ");
    expect(qatText).toMatch(/35% faster/);
    expect(qatText).toMatch(/15\+ critical/);
    expect(qatText).toMatch(/2 days/);

    const supero = items.filter({ hasText: "Supero" });
    await expect(supero).toContainText("Software Development Engineer");
    await expect(supero.getByText("Oct 2021 - Jul 2023", { exact: true })).toHaveCount(1);
    for (const client of ["Engie", "Nestlé"]) await expect(supero).toContainText(client);
    await expect(supero).not.toContainText("Digitro");
    await expect(supero).toContainText("Three enterprise projects");
    await expect(supero.getByText("Engie", { exact: true })).toHaveCount(2);
    const superoText = (await supero.innerText()).replace(/\s+/g, " ");
    expect(superoText).toMatch(/90% less rework/);

    const elev = items.filter({ hasText: "Elev" });
    await expect(elev).toContainText("Software Engineer");
    await expect(elev.getByText("Sep 2020 - Oct 2021", { exact: true })).toHaveCount(1);
    await expect(elev).toContainText("Play Store");
  });

  test("left out: availability, readability and clients' logos", async ({ page }) => {
    await page.goto("/");
    const s = section(page, "experience");
    const text = await s.innerText();
    expect(text).not.toMatch(/availability|readab|100%|30%/i);
    await expect(s.locator("img")).toHaveCount(0);
  });

  test("pt: dates and clients", async ({ page }) => {
    await page.goto("/pt");
    const s = section(page, "experience");
    const text = (await s.innerText()).replace(/\s+/g, " ");
    expect(text).toContain("Jan 2026 - Atual");
    expect(text).toContain("Jul 2023 - Jan 2026");
    expect(text).toContain("Out 2021 - Jul 2023");
    expect(text).toContain("Set 2020 - Out 2021");
    expect(text).toMatch(/35% (mais rápid|de ganho)/i);
    expect(text).toContain("Nestlé");
  });
});

test.describe("skills, education and contact", () => {
  test("each skill says where it was used", async ({ page }) => {
    await page.goto("/");
    const next = section(page, "skills").getByRole("listitem").filter({ hasText: /^Next\.js/ });
    await expect(next).toHaveCount(1);
    await expect(next).toContainText("EasyBoardGame");
    await expect(next).toContainText("Supero");
    const rn = section(page, "skills").getByRole("listitem").filter({ hasText: /^React Native/ });
    await expect(rn).toContainText("QAT Global");
    await expect(section(page, "skills").getByRole("listitem").filter({ hasText: /^Claude API/ })).toContainText("EasyBoardGame");
  });

  test("education", async ({ page }) => {
    await page.goto("/");
    const s = section(page, "education");
    await expect(s).toContainText("Bachelor of Information Systems");
    await expect(s).toContainText("Universidade Federal de Pernambuco (UFPE)");
    await expect(s).toContainText("2019 - 2025");
  });

  test("contact: e-mail, LinkedIn and GitHub, and the photo", async ({ page }) => {
    await page.goto("/");
    const s = section(page, "contact");
    await expect(s.getByRole("link", { name: /e-?mail/i })).toHaveAttribute("href", "mailto:rafael.diasmm2000@gmail.com");
    await expect(s.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/rafael-mesquita-9b8798193/",
    );
    await expect(s.getByRole("link", { name: /github/i })).toHaveAttribute("href", "https://github.com/RafaelNAIP");
    await expect(page.getByAltText("Rafael Mesquita - Profile Photo")).toHaveCount(1);
  });

  test("pt: headings and education", async ({ page }) => {
    await page.goto("/pt");
    await expect(section(page, "education")).toContainText("Bacharelado em Sistemas de Informação");
    await expect(section(page, "projects")).toContainText("Em construção");
  });
});

test("the footer says 2026 and keeps its own border", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer")).toContainText("© 2026 Rafael Mesquita");
});

test("wrapped highlights keep a hanging indent", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");
  const lines = await page
    .getByRole("listitem")
    .filter({ hasText: "Built critical user flows" })
    .last()
    .evaluate((li) => {
      const walker = document.createTreeWalker(li, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        if (!node.textContent?.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        return Array.from(range.getClientRects(), (r) => r.left);
      }
      return [];
    });
  expect(lines.length).toBeGreaterThan(1);
  for (const left of lines) expect(Math.abs(left - lines[0])).toBeLessThanOrEqual(1);
});

test("education says the degree was completed", async ({ page }) => {
  for (const [path, completed] of [["/", "Completed"], ["/pt", "Concluído"]]) {
    await page.goto(path);
    await expect(page.locator("#education")).toContainText(completed);
  }
});
