import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import * as data from "@/content/data";
import { formatPercent, formatSeconds, formatThousands, formatUsd } from "@/content";

const { experience, projects, links } = data;
// Everything below is checked loosely typed on purpose: the tests describe the
// Phase 2 content before the types exist.
const E = en as any;
const P = pt as any;
const D = data as any;

const everything = JSON.stringify({ en, pt, data: { ...data } });

describe("hero (PLANO.md, section 2)", () => {
  it("uses the positioning from the plan", () => {
    expect(E.hero.title).toBe("Fullstack engineer building AI products people can check");
    expect(E.hero.support).toBe(
      "Over six years shipping React and React Native to production. Now building with the Claude API, RAG, Next.js and NestJS, with tests first and evals before opinions.",
    );
    expect(P.hero.title).toBe("Engenheiro fullstack. Faço produtos com IA que mostram a fonte");
    expect(P.hero.support).toMatch(/mais de seis anos/i);
  });
  it("does not call Rafael senior", () => {
    expect(E.hero.title).toBeTruthy();
    expect(JSON.stringify([E.hero, P.hero])).not.toMatch(/senior|sênior/i);
  });
});

describe("experience (CV, filtered by the plan)", () => {
  const by = Object.fromEntries(experience.map((e: any) => [e.id, e]));

  it("uses the contract role names from the CV", () => {
    expect(by.qat.role).toBe("Mobile Developer");
    expect(by.supero.role).toBe("Software Development Engineer");
    expect(by.elev.role).toBe("Software Engineer");
  });

  it("Ilia: first job, senior role, no metric, Jan 2026 to present", () => {
    expect(experience.map((e: any) => e.id)).toEqual(["ilia", "qat", "supero", "elev"]);
    expect(by.ilia).toMatchObject({ company: "Ilia", role: "Senior React Developer", start: { year: 2026, month: 1 }, end: null });
    expect(by.ilia.highlights).toHaveLength(3);
    expect(by.ilia.highlights.map((h: any) => h.metric)).toEqual([undefined, undefined, undefined]);
    const en3 = by.ilia.highlights.map((h: any) => E.experience.highlights[h.id]).join(" ");
    const pt3 = by.ilia.highlights.map((h: any) => P.experience.highlights[h.id]).join(" ");
    expect(E.experience.items.ilia.summary).toMatch(/fintech MVP/);
    expect(en3).toMatch(/Module Federation/);
    expect(en3).toMatch(/GitHub Copilot/);
    expect(P.experience.items.ilia.summary).toMatch(/fintech/);
    expect(pt3).toMatch(/Module Federation/);
    expect(pt3).toMatch(/GitHub Copilot/);
  });

  it("resume per language", () => {
    expect(links.resume).toEqual({ en: "/Rafael_Mesquita_Resume_EN.pdf", pt: "/Rafael_Mesquita_CV_PT.pdf" });
  });

  it("Ilia skills", () => {
    expect(D.placeNames.ilia).toBe("Ilia");
    const all = Object.fromEntries(D.skillGroups.flatMap((g: any) => g.skills.map((s: any) => [s.name, s.usedIn])));
    for (const n of ["NestJS", "React", "TypeScript", "Jest", "Micro-frontends"]) expect(all[n][0], n).toBe("ilia");
    expect(all["GitHub Copilot"]).toEqual(["ilia"]);
    expect(all["Nx"]).toEqual(["ilia", "yourview"]);
    expect(all["Module Federation"]).toEqual(["ilia"]);
    const ai = D.skillGroups.find((g: any) => g.id === "ai").skills;
    expect(ai[ai.length - 1].name).toBe("GitHub Copilot");
  });

  it("QAT Global: 35%, 15+ bugs in 2 days alone, code review", () => {
    expect(by.qat.highlights.map((h: any) => h.metric)).toEqual(["35%", "15+", undefined]);
    const text = by.qat.highlights.map((h: any) => `${h.metric ?? ""} ${E.experience.highlights[h.id]}`).join(" | ");
    expect(text).toMatch(/35% faster/i);
    expect(text).toMatch(/15\+ critical/i);
    expect(text).toMatch(/2 days/i);
    expect(text).toMatch(/alone|sole|on my own/i);
    expect(text).toMatch(/code review|reviewed/i);
  });

  it("Supero: the three engagements, by client name only", () => {
    expect(by.supero.engagements.map((x: any) => x.client)).toEqual(["Engie", "Engie", "Nestlé"]);
    const text = (id: string) => E.experience.engagements[id] as string;
    const ids = by.supero.engagements.map((x: any) => x.id);
    expect(text(ids[0])).toMatch(/first automated tests/i);
    expect(text(ids[0])).toMatch(/TDD/);
    expect(text(ids[0])).toMatch(/BDD/);
    expect(text(ids[1])).toMatch(/MVP/);
    expect(text(ids[1])).toMatch(/micro-?frontends?/i);
    expect(E.experience.items.supero.summary).toMatch(/^Three enterprise projects/);
    expect(by.supero.engagements[2].metric).toBe("90%");
    expect(text(ids[2])).toMatch(/React Native/);
    expect(text(ids[2])).toMatch(/offline-first/i);
    expect(text(ids[2])).toMatch(/rework/i);
  });

  it("Elev: Play Store, intern mentoring, Node and Postgres", () => {
    const text = [E.experience.items.elev.summary, ...by.elev.highlights.map((h: any) => E.experience.highlights[h.id])].join(" ");
    expect(text).toMatch(/Play Store/);
    expect(text).toMatch(/intern/i);
    expect(text).toMatch(/Node/);
    expect(text).toMatch(/Postgres/);
  });

  it("leaves out what the plan says to leave out", () => {
    expect(Object.keys(E.experience.highlights).length).toBeGreaterThan(0);
    const exp = JSON.stringify([E.experience, P.experience]);
    expect(exp).not.toMatch(/availability|disponibilidade/i);
    expect(exp).not.toMatch(/readab|legibilidade/i);
    expect(exp).not.toMatch(/\b30%/);
    expect(exp).not.toMatch(/\b100%/);
  });

  it("keeps the dates: Supero 10/2021 to 07/2023, QAT Global 07/2023 to 01/2026", () => {
    expect(by.supero).toMatchObject({ start: { year: 2021, month: 10 }, end: { year: 2023, month: 7 } });
    expect(by.qat).toMatchObject({ start: { year: 2023, month: 7 }, end: { year: 2026, month: 1 } });
    expect(everything).not.toMatch(/01\/2024|Jan 2024/);
  });

  it("every highlight and engagement has a text in both languages", () => {
    const ids = experience.flatMap((e: any) => [...e.highlights, ...(e.engagements ?? [])].map((x: any) => x.id));
    expect(ids.length).toBeGreaterThanOrEqual(9);
    for (const id of ids) {
      const t = { ...E.experience.highlights, ...E.experience.engagements }[id];
      const u = { ...P.experience.highlights, ...P.experience.engagements }[id];
      expect(t, `en ${id}`).toBeTruthy();
      expect(u, `pt ${id}`).toBeTruthy();
    }
  });
});

describe("projects", () => {
  const by = Object.fromEntries(projects.map((p: any) => [p.id, p]));

  it("has the five projects, EasyBoardGame first", () => {
    expect(projects.map((p: any) => p.id)).toEqual(["easyboardgame", "monorepo", "yourview", "android", "tower-defense"]);
  });

  it("Yourview: under construction, no code link (private repository)", () => {
    expect(by.yourview.status).toBe("building");
    expect(by.yourview.code).toBeUndefined();
    expect(by.yourview.live).toBeUndefined();
    expect(by.yourview.tags).toEqual(expect.arrayContaining(["Angular", "NestJS", "PostgreSQL"]));
    expect(JSON.stringify(by.yourview)).not.toMatch(/github\.com\/RafaelNAIP\/yourview/i);
  });

  it("Android app: only the code link, no APK", () => {
    expect(by.android.code).toBe("https://github.com/RafaelNAIP/EasyBoardGame-Android");
    expect(by.android.live).toBeUndefined();
    expect(by.android.tags).toEqual(expect.arrayContaining(["Kotlin", "Jetpack Compose"]));
    expect(JSON.stringify([E.projects.items.android, P.projects.items.android])).not.toMatch(/\bAPK\b.*(download|baixe)/i);
  });

  it("Monorepo: 598 tests (confirmed by running the suite on 2026-12-15), SSE, Prisma, MongoDB", () => {
    const text = E.projects.items.monorepo.description;
    expect(text).toMatch(/598 tests/);
    expect(P.projects.items.monorepo.description).toMatch(/598 testes/);
    expect(by.monorepo.tags).toEqual(expect.arrayContaining(["Prisma", "MongoDB"]));
    expect(text).toMatch(/SSE/);
    expect(text).toMatch(/Prisma/);
    expect(text).toMatch(/MongoDB/);
  });

  it("Tower Defense: stack from Phase 0 is kept", () => {
    expect(by["tower-defense"].tags).toEqual(["React", "TypeScript", "Vite", "Zustand", "Vitest", "Tailwind CSS"]);
  });

  it("image files exist; projects without a public site have no screenshot", () => {
    for (const id of ["easyboardgame", "monorepo", "tower-defense"]) {
      expect(by[id].image, id).toMatch(/^\/projects\/.+\.png$/);
      expect(existsSync(join("public", by[id].image)), by[id].image).toBe(true);
    }
    expect(by.yourview.image).toBeUndefined();
    expect(by.android.image).toBeUndefined();
    expect(by.yourview.art).toBeTruthy();
    expect(by.android.art).toBeTruthy();
  });

  it("has a building label in both languages", () => {
    expect(E.projects.buildingLabel).toBe("In construction");
    expect(P.projects.buildingLabel).toBe("Em construção");
  });
});

describe("EasyBoardGame case study", () => {
  it("numbers match docs/decisions/rag-vs-full-context.md (final decision, 2026-12-23)", () => {
    expect(D.caseStudy.evals).toEqual({
      questions: 83,
      fullContext: { rounds: 3, tokens: 50_016, passed: 238, total: 249, coldUsd: 0.0064, warmUsd: 0.0008, medianSeconds: 1.8 },
      rag: { rounds: 4, tokens: 8_965, passed: 320, total: 332, coldUsd: 0.0012, warmUsd: 0.001, medianSeconds: 3.4 },
    });
  });

  it("the totals are the questions times the rounds", () => {
    const { questions, fullContext, rag } = D.caseStudy.evals;
    expect(fullContext.total).toBe(questions * fullContext.rounds);
    expect(rag.total).toBe(questions * rag.rounds);
  });

  it("does not carry the numbers of the earlier rounds", () => {
    const text = JSON.stringify([E.caseStudy, P.caseStudy, D.caseStudy]);
    expect(text).not.toMatch(/86%|38 (of|das)|\b38\b|7_?000|0\.036/);
    expect(text).not.toMatch(/83%|\b4[34] (of|de)\b|\b44\b|48_?800|8_?100|0\.04[56]/);
  });

  it("the caption says how much was measured, in both languages", () => {
    for (const { compare } of [E.caseStudy, P.caseStudy]) {
      expect(compare.caption).toMatch(/\b83 (questions|perguntas)\b/);
      expect(compare.caption).toMatch(/\b4 (rounds|rodadas)\b.*\b3\b/);
    }
  });

  it("the token cut is 82% and the cold cache saving about 80%, from the same numbers", () => {
    const { fullContext, rag } = D.caseStudy.evals;
    expect(Math.round((1 - rag.tokens / fullContext.tokens) * 100)).toBe(82);
    expect(Math.round((1 - rag.coldUsd / fullContext.coldUsd) * 10) * 10).toBe(80);
    for (const { compare } of [E.caseStudy, P.caseStudy]) {
      expect(compare.conclusion).toMatch(/82%/);
      expect(compare.conclusion).toMatch(/80%/);
    }
  });

  it("the conclusion also says where the full manual wins, and does not claim better answers", () => {
    expect(E.caseStudy.compare.conclusion).toMatch(/warm cache.*full manual is cheaper/i);
    expect(E.caseStudy.compare.conclusion).toMatch(/faster/i);
    expect(E.caseStudy.compare.conclusion).toMatch(/could be luck/i);
    expect(P.caseStudy.compare.conclusion).toMatch(/cache quente.*manual inteiro sai mais barato/i);
    expect(P.caseStudy.compare.conclusion).toMatch(/mais rápido/i);
    expect(P.caseStudy.compare.conclusion).toMatch(/pode ser sorte/i);
  });

  it("the conclusion gives the warm cache cost of both modes, from the same numbers", () => {
    const { fullContext, rag } = D.caseStudy.evals;
    for (const [locale, { compare }] of [["en", E.caseStudy], ["pt", P.caseStudy]] as const) {
      expect(compare.conclusion).toContain(formatUsd(locale, fullContext.warmUsd));
      expect(compare.conclusion).toContain(formatUsd(locale, rag.warmUsd));
    }
  });

  it("says the cold cache cost is calculated, not measured", () => {
    expect(E.caseStudy.compare.costCold).toMatch(/calculated/i);
    expect(P.caseStudy.compare.costCold).toMatch(/calculado/i);
  });

  it("formats numbers per language", () => {
    expect(formatThousands("en", 48_800)).toBe("48.8k");
    expect(formatThousands("pt", 48_800)).toBe("48,8 mil");
    expect(formatThousands("en", 8_100)).toBe("8.1k");
    expect(formatThousands("pt", 8_100)).toBe("8,1 mil");
    expect(formatUsd("en", 0.045)).toBe("$0.045");
    expect(formatUsd("pt", 0.045)).toBe("US$ 0,045");
    expect(formatUsd("en", 0.046)).toBe("$0.046");
    expect(formatUsd("pt", 0.046)).toBe("US$ 0,046");
    expect(formatThousands("en", 50_016)).toBe("50k");
    expect(formatThousands("pt", 8_965)).toBe("9 mil");
    expect(formatUsd("en", 0.0064)).toBe("$0.0064");
    expect(formatUsd("pt", 0.0012)).toBe("US$ 0,0012");
    expect(formatPercent("en", 320 / 332)).toBe("96.4%");
    expect(formatPercent("pt", 238 / 249)).toBe("95,6%");
    expect(formatSeconds("en", 1.8)).toBe("1.8 s");
    expect(formatSeconds("pt", 3.4)).toBe("3,4 s");
  });

  it("the example chat is a real rule from the example game, with the right section and page", () => {
    // manuais/exemplo/clean.md: "## 3. Turno (p. 3)" ... "Você não pode comprar cartas e jogar uma carta no mesmo turno."
    expect(D.caseStudy.chat).toEqual({ section: "3", page: 3 });
    expect(E.caseStudy.chat.question).toBe("Can I buy cards and play a card in the same turn?");
    expect(P.caseStudy.chat.question).toBe("Posso comprar cartas e jogar uma carta no mesmo turno?");
    expect(E.caseStudy.chat.answer).toMatch(/^No\./);
    expect(P.caseStudy.chat.answer).toMatch(/^Não\./);
    expect(E.caseStudy.chat.answer).toMatch(/exactly one action/i);
    expect(P.caseStudy.chat.answer).toMatch(/exatamente uma ação/i);
  });

  it("says RAG is live, and only on the first question about the longest rulebook", () => {
    expect(E.caseStudy.ragStatus).toMatch(/live since December 2026/i);
    expect(E.caseStudy.ragStatus).toMatch(/only (for|on) the first question/i);
    expect(E.caseStudy.ragStatus).toMatch(/full manual/i);
    expect(P.caseStudy.ragStatus).toMatch(/no ar desde dezembro de 2026/i);
    expect(P.caseStudy.ragStatus).toMatch(/só na primeira pergunta/i);
    expect(P.caseStudy.ragStatus).toMatch(/manual inteiro/i);
    expect(JSON.stringify([E.caseStudy, P.caseStudy])).not.toMatch(/not turned on|não está ligad/i);
  });

  it("tells what went wrong: RAG waited for two passing rounds, and takes back answers in conversations", () => {
    expect(E.caseStudy.compare.failures).toMatch(/two rounds in a row/i);
    expect(E.caseStudy.compare.failures).toMatch(/take back a correct answer/i);
    expect(P.caseStudy.compare.failures).toMatch(/duas rodadas seguidas/i);
    expect(P.caseStudy.compare.failures).toMatch(/voltar atrás de uma resposta certa/i);
  });
});

describe("skills", () => {
  const ids = new Set([...experience.map((e: any) => e.id), ...projects.map((p: any) => p.id)]);

  it("every skill says where it was used, and the places exist", () => {
    const names: string[] = [];
    expect(D.skillGroups.length).toBeGreaterThanOrEqual(4);
    for (const g of D.skillGroups) {
      expect(E.skills.groups[g.id], `en group ${g.id}`).toBeTruthy();
      expect(P.skills.groups[g.id], `pt group ${g.id}`).toBeTruthy();
      for (const s of g.skills) {
        names.push(s.name);
        expect(s.usedIn.length, s.name).toBeGreaterThan(0);
        for (const where of s.usedIn) expect(ids.has(where), `${s.name} -> ${where}`).toBe(true);
      }
    }
    expect(new Set(names).size).toBe(names.length);
  });

  it("covers the stack of the target role", () => {
    const names = D.skillGroups.flatMap((g: any) => g.skills.map((s: any) => s.name));
    for (const n of ["React", "React Native", "Next.js", "NestJS", "TypeScript", "Claude API", "PostgreSQL", "Playwright"]) {
      expect(names, n).toContain(n);
    }
  });
});

describe("skills order", () => {
  it("AI, backend, frontend, mobile, testing", () => {
    expect(D.skillGroups.map((g: any) => g.id)).toEqual(["ai", "backend", "frontend", "mobile", "quality"]);
  });
});

describe("education and contact", () => {
  it("UFPE, 2019 to 2025", () => {
    expect(D.education).toMatchObject({ school: "Universidade Federal de Pernambuco (UFPE)", start: 2019, end: 2025 });
    expect(E.education.degree).toBe("Bachelor of Information Systems");
    expect(P.education.degree).toBe("Bacharelado em Sistemas de Informação");
  });
  it("has e-mail, LinkedIn and GitHub, and no phone number anywhere", () => {
    expect(links.email).toBe("rafael.diasmm2000@gmail.com");
    expect(everything).not.toMatch(/99522|\(81\)/);
  });
});

describe("page rules", () => {
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? files(join(dir, d.name)) : /\.tsx$/.test(d.name) ? [join(dir, d.name)] : [],
    );
  // opengraph-image.tsx draws a 1200x630 picture, not a page: fixed sizes are right there.
  const sources = [...files("components"), ...files("app")].filter((f) => !f.endsWith("opengraph-image.tsx"));

  it("has the section components", () => {
    for (const f of ["hero", "case-study", "projects", "experience", "skills", "education", "contact", "board", "theme-toggle"]) {
      expect(existsSync(join("components", `${f}.tsx`)), f).toBe(true);
    }
  });

  it("no fixed height anywhere (that is what broke the phone in Phase 0)", () => {
    const bad = sources.flatMap((f) =>
      readFileSync(f, "utf8")
        .split("\n")
        .map((line, i) => ({ f, line, i }))
        .filter(({ line }) => /(?:^|[\s"'`{])h-(?:\d|\[|px)/.test(line) || /\bstyle=\{\{[^}]*\bheight:/.test(line))
        .map(({ f, i }) => `${f}:${i + 1}`),
    );
    expect(bad).toEqual([]);
  });

  it("the site opens in Noite whatever the system says (the button keeps the choice)", () => {
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toMatch(/:root\s*\{[^}]*color-scheme:\s*dark;/);
    expect(css).not.toMatch(/color-scheme:\s*light dark/);
    expect(css).not.toMatch(/prefers-color-scheme/);
    expect(readFileSync("components/theme-toggle.tsx", "utf8")).not.toMatch(/matchMedia|prefers-color-scheme/);
  });

  it("the theme is set before paint by an inline script, not by React", () => {
    const layout = readFileSync("app/[locale]/layout.tsx", "utf8");
    expect(layout).toMatch(/localStorage\.getItem\(["']theme["']\)/);
    expect(layout).toMatch(/suppressHydrationWarning/);
  });
});
