import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { formatMonthYear, getContent, locales } from "@/content";
import { education, experience, links, projects, skillGroups } from "@/content/data";
import type { Locale } from "@/content/types";
import { resumeHtml } from "@/resume/html";
import { readPdf } from "./pdf";

/** Line wraps differ between text and layout, so texts are compared without any whitespace. */
const squash = (s: string) => s.normalize("NFC").replace(/[\s­]+/g, "");

/** Brazilian phone formats. The real number is never written here: the repository is public. */
const PHONE = /\+55|\(\d{2}\)|9\d{4}[-.]?\d{4}|\d{10,}/;

const entities: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
const htmlText = (html: string) =>
  html
    .replace(/<head>[\s\S]*<\/head>/, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39);/g, (e) => entities[e]);
const htmlLinks = (html: string) => [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);

/** Chromium writes `https://host` as `https://host/`: links are compared in that form. */
const href = (url: string) => new URL(url).href;
const file = (locale: Locale) => `public${links.resume[locale]}`;
const featured = ["easyboardgame", "monorepo", "yourview"] as const;

it("`npm run resume` exists", () => {
  expect(JSON.parse(readFileSync("package.json", "utf8")).scripts.resume).toBeTruthy();
});

describe.each(locales)("resume PDF (%s)", (locale) => {
  const c = getContent(locale);
  const pdf = readPdf(file(locale));
  const text = squash(pdf.text);
  const has = (s: string) => expect(text).toContain(squash(s));

  it("is A4, one or two pages", () => {
    expect(pdf.pages.length).toBeGreaterThanOrEqual(1);
    expect(pdf.pages.length).toBeLessThanOrEqual(2);
    for (const { width, height } of pdf.pages) {
      expect(Math.abs(width - 595.28)).toBeLessThan(1.5);
      expect(Math.abs(height - 841.89)).toBeLessThan(1.5);
    }
  });

  it("has name and contact, as text and as links", () => {
    has("Rafael Mesquita");
    has(links.email);
    for (const url of [links.linkedin, links.github, "https://rafaelmesquita.vercel.app"]) {
      has(url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""));
      expect(pdf.links).toContain(href(url));
    }
    expect(pdf.links).toContain(`mailto:${links.email}`);
  });

  it("has no phone number", () => {
    expect(text).not.toMatch(PHONE);
    expect(pdf.links.filter((l) => l.startsWith("tel:") || /wa\.me|whatsapp/i.test(l))).toEqual([]);
  });

  it("has every job with role, company, dates and results", () => {
    for (const job of experience) {
      has(job.role);
      has(job.company);
      has(`${formatMonthYear(c, job.start)} – ${formatMonthYear(c, job.end)}`);
      has(c.experience.items[job.id].summary);
      for (const h of job.highlights) has(`${h.metric ?? ""} ${c.experience.highlights[h.id]}`);
      for (const e of job.engagements ?? []) {
        has(e.client);
        has(`${e.metric ?? ""} ${c.experience.engagements[e.id]}`);
      }
    }
  });

  it("has the personal projects, EasyBoardGame first", () => {
    let last = -1;
    for (const id of featured) {
      const project = projects.find((p) => p.id === id)!;
      has(c.projects.items[id].description);
      const at = text.indexOf(squash(project.title));
      expect(at, project.title).toBeGreaterThan(last);
      last = at;
      for (const url of [project.live, project.code]) if (url) expect(pdf.links).toContain(href(url));
    }
    has(c.projects.buildingLabel);
  });

  it("says where RAG is on in the published EasyBoardGame", () => {
    has(c.caseStudy.ragStatus);
    expect(pdf.text.replace(/\s+/g, " ")).not.toMatch(/not turned on|não está ligad/i);
  });

  it("has summary, skills and education", () => {
    has(c.hero.support);
    for (const group of skillGroups) {
      has(c.skills.groups[group.id]);
      for (const skill of group.skills) has(skill.name);
    }
    has(c.education.degree);
    has(education.school);
    has(c.education.location);
    has(`${education.start} – ${education.end}`);
  });

  it("reads in order: contact, summary, projects, experience, skills, education", () => {
    const marks = [
      links.email,
      c.hero.support,
      c.projects.items.easyboardgame.description,
      ...experience.map((job) => c.experience.items[job.id].summary),
      c.skills.heading,
      c.education.degree,
    ];
    const at = marks.map((m) => text.indexOf(squash(m)));
    expect(at).not.toContain(-1);
    expect(at).toEqual([...at].sort((a, b) => a - b));
  });

  it("is in sync with content/ (if this fails, run `npm run resume` and commit the PDFs)", () => {
    const html = resumeHtml(locale);
    expect(text).toBe(squash(htmlText(html)));
    expect([...new Set(pdf.links)].sort()).toEqual([...new Set(htmlLinks(html).map(href))].sort());
  });
});

describe.each([
  { locale: "en", ai: /more than 50%/i, team: /whole team/i, completed: "Completed" },
  { locale: "pt", ai: /mais de 50%/i, team: /time inteiro/i, completed: "Concluído" },
] as const)("facts added by Rafael ($locale)", ({ locale, ai, team, completed }) => {
  const c = getContent(locale);
  const text = squash(readPdf(file(locale)).text);
  const has = (s: string) => expect(text).toContain(squash(s));

  it("says how much faster the work got with AI at Ilia", () => {
    expect(c.experience.highlights["ilia-ai"]).toMatch(ai);
    has(c.experience.highlights["ilia-ai"]);
  });

  it("says the Webpack fix unblocked the team", () => {
    expect(c.experience.engagements["engie-pv"]).toMatch(/Webpack/);
    expect(c.experience.engagements["engie-pv"]).toMatch(team);
    has(c.experience.engagements["engie-pv"]);
  });

  it("says the degree was completed", () => {
    has(`${completed} · ${education.start} – ${education.end}`);
  });
});
