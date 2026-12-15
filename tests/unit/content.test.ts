import { describe, expect, it } from "vitest";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { experience, projects, links } from "@/content/data";
import { getContent, locales } from "@/content";

function leaves(value: unknown, path = ""): Array<[string, unknown]> {
  if (Array.isArray(value)) return value.flatMap((v, i) => leaves(v, `${path}.${i}`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  return [[path.replace(/^\./, ""), value]];
}

const enLeaves = leaves(en);
const ptLeaves = leaves(pt);

describe("translations", () => {
  it("both locales are registered", () => {
    expect([...locales]).toEqual(["en", "pt"]);
    expect(getContent("en")).toBe(en);
    expect(getContent("pt")).toBe(pt);
  });

  it("pt has exactly the same keys as en (nothing missing, nothing extra)", () => {
    expect(ptLeaves.map(([p]) => p)).toEqual(enLeaves.map(([p]) => p));
  });

  it("no translation is empty", () => {
    for (const [name, ls] of [["en", enLeaves], ["pt", ptLeaves]] as const) {
      for (const [path, v] of ls) {
        expect(typeof v, `${name}.${path}`).toBe("string");
        expect((v as string).trim().length, `${name}.${path}`).toBeGreaterThan(0);
      }
    }
  });

  it("pt text is not a copy of the English text, except for proper names", () => {
    // Identical strings allowed: name and brand labels, months spelled the same.
    const allowed = [/^header\.(linkedinLabel|githubLabel)$/, /^months\.(0|2|5|6|10)$/];
    const copies = enLeaves
      .filter(([p, v], i) => v === ptLeaves[i][1] && !allowed.some((re) => re.test(p)))
      .map(([p]) => p);
    expect(copies).toEqual([]);
  });

  it("every experience and project has a text in both languages", () => {
    for (const c of [en, pt]) {
      expect(Object.keys(c.experience.items).sort()).toEqual(experience.map((e) => e.id).sort());
      expect(Object.keys(c.projects.items).sort()).toEqual(projects.map((p) => p.id).sort());
    }
  });
});

describe("facts kept as they are on the live site", () => {
  it("experience dates", () => {
    const by = Object.fromEntries(experience.map((e) => [e.company, e]));
    expect(by["Ilia"]).toMatchObject({ start: { year: 2026, month: 1 }, end: null });
    expect(by["QAT Global"]).toMatchObject({ start: { year: 2023, month: 7 }, end: { year: 2026, month: 1 } });
    expect(by["Supero"]).toMatchObject({ start: { year: 2021, month: 10 }, end: { year: 2023, month: 7 } });
    expect(by["Elev"]).toMatchObject({ start: { year: 2020, month: 9 }, end: { year: 2021, month: 10 } });
  });
  it("project links use fixed production domains", () => {
    expect(projects.map((p) => [p.title, p.live, p.code])).toEqual([
      ["EasyBoardGame", "https://easyboardgamevercelapp.vercel.app/en", "https://github.com/RafaelNAIP/EasyBoardGame"],
      ["B2B Multi-Tenant Monorepo", "https://monorepo-b2-b-multi-tenant.vercel.app", "https://github.com/RafaelNAIP/Monorepo-B2B-Multi-Tenant"],
      ["Yourview", undefined, undefined],
      ["EasyBoardGame Android", undefined, "https://github.com/RafaelNAIP/EasyBoardGame-Android"],
      ["React Tower Defense Game", "https://react-tower-defense-game.vercel.app", "https://github.com/RafaelNAIP/React-Tower-Defense-Game"],
    ]);
    expect(links).toMatchObject({
      linkedin: "https://www.linkedin.com/in/rafael-mesquita-9b8798193/",
      github: "https://github.com/RafaelNAIP",
      resume: { en: "/Rafael_Mesquita_Resume_EN.pdf", pt: "/Rafael_Mesquita_CV_PT.pdf" },
    });
  });
  it("English text of the live site is unchanged", () => {
    expect(en.hero.support).toContain("Over six years");
    expect(en.meta.title).toBe("Rafael Mesquita | Software Engineer");
    expect(en.projects.items["tower-defense"].description).toBe(
      "A tower defense game built with React and TypeScript, with keyboard controls and reduced motion support",
    );
  });
});
