/**
 * The resume as a standalone HTML page, printed to PDF by `npm run resume`.
 * Every text comes from content/: the site and the resume cannot say different things.
 * One column, real text, no generated content, so screening systems read it in order.
 */
import { readFileSync } from "node:fs";
import { formatMonthYear, getContent, localeInfo } from "../content";
import { education, experience, links, projects, siteName, skillGroups } from "../content/data";
import type { ExperienceData, Locale, ProjectData, ProjectId } from "../content/types";

/** Personal projects on the resume, in order. The others stay on the site: one page. */
const FEATURED: ProjectId[] = ["easyboardgame", "monorepo", "yourview"];

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const anchor = (href: string, text: string) => `<a href="${escape(href)}">${escape(text)}</a>`;
const shortUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
const result = (metric: string | undefined, text: string) =>
  `${metric ? `<strong>${escape(metric)}</strong> ` : ""}${escape(text)}`;

function fontFace(family: string, weight: number, file: string) {
  const data = readFileSync(new URL(`../app/fonts/${file}`, import.meta.url)).toString("base64");
  return `@font-face{font-family:"${family}";font-weight:${weight};src:url(data:font/woff2;base64,${data}) format("woff2")}`;
}

/** Colors of the site's light theme (app/globals.css), on white paper. */
const style = () => `
${fontFace("Figtree", 400, "figtree-latin-400.woff2")}
${fontFace("Figtree", 600, "figtree-latin-600.woff2")}
${fontFace("Chakra Petch", 600, "chakra-petch-latin-600.woff2")}
@page { size: A4; margin: 9mm 12mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: #fff; color: #1D1440; font: 400 9.5pt/1.28 "Figtree", sans-serif; font-variant-ligatures: none; }
h1, h2, h3 { font-family: "Chakra Petch", sans-serif; font-weight: 600; line-height: 1.2; }
h1 { font-size: 21pt; }
h1::after { content: ""; display: block; width: 28pt; height: 3pt; margin: 1pt 0 2.5pt; background: #FFC93C; }
h2 { font-size: 11.5pt; color: #5B34C9; border-bottom: 0.75pt solid #CFC7EA; padding-bottom: 1.5pt; margin: 6pt 0 3pt; break-after: avoid; }
h3 { font-size: 10.4pt; }
strong { font-weight: 600; }
a { color: #5B34C9; text-decoration: none; }
.headline { font-weight: 600; font-size: 10.5pt; }
.row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; column-gap: 10pt; break-after: avoid; }
.contact { display: flex; flex-wrap: wrap; column-gap: 11pt; list-style: none; margin-top: 2pt; }
.muted { color: #5A4D86; }
.urls { display: flex; column-gap: 8pt; }
.tags { flex: 1; font-size: 9.5pt; }
article { break-inside: avoid; }
article + article { margin-top: 4.5pt; }
ul.results { list-style: none; }
/* The square is inline, not positioned: positioned boxes are painted last, out of reading order. */
ul.results li { padding-left: 9pt; text-indent: -9pt; }
ul.results li::before { content: ""; display: inline-block; width: 3pt; height: 3pt; margin: 0 5pt 0 1pt; vertical-align: 0.2em; background: #5B34C9; }
`;

export function resumeHtml(locale: Locale): string {
  const c = getContent(locale);

  const project = ({ id, title, tags, live, code, status }: ProjectData) => {
    const urls = [
      live && anchor(live, c.projects.liveLabel),
      code && anchor(code, c.projects.codeLabel),
      status === "building" && `<span class="muted">${escape(c.projects.buildingLabel)}</span>`,
    ].filter(Boolean);
    return `<article>
<div class="row"><h3>${escape(title)}</h3><p class="tags muted">${escape(tags.join(", "))}</p><p class="urls">${urls.join("")}</p></div>
<p>${escape(c.projects.items[id].description)}${id === "easyboardgame" ? ` ${escape(c.caseStudy.ragStatus)}` : ""}</p>
</article>`;
  };

  const job = (item: ExperienceData) => {
    const items = [
      ...item.highlights.map((h) => result(h.metric, c.experience.highlights[h.id])),
      ...(item.engagements ?? []).map(
        (e) => `<strong>${escape(e.client)}:</strong> ${result(e.metric, c.experience.engagements[e.id])}`,
      ),
    ];
    return `<article>
<div class="row"><h3>${escape(item.role)} · ${escape(item.company)}</h3><p class="muted">${formatMonthYear(c, item.start)} – ${formatMonthYear(c, item.end)}</p></div>
<p>${escape(c.experience.items[item.id].summary)}</p>
<ul class="results">${items.map((i) => `<li>${i}</li>`).join("")}</ul>
</article>`;
  };

  const section = (heading: string, body: string) => `<section><h2>${escape(heading)}</h2>${body}</section>`;

  return `<!doctype html>
<html lang="${localeInfo[locale].htmlLang}">
<head><meta charset="utf-8"><title>${siteName} - ${escape(c.resume.title)}</title><style>${style()}</style></head>
<body>
<header>
<h1>${siteName}</h1>
<p class="headline">${escape(c.hero.title)}</p>
<ul class="contact">
<li>${anchor(`mailto:${links.email}`, links.email)}</li>
${[links.linkedin, links.github, links.site].map((url) => `<li>${anchor(url, shortUrl(url))}</li>`).join("\n")}
</ul>
</header>
${section(c.resume.summaryHeading, `<p>${escape(c.hero.support)}</p>`)}
${section(c.resume.projectsHeading, FEATURED.map((id) => project(projects.find((p) => p.id === id)!)).join("\n"))}
${section(c.experience.heading, experience.map(job).join("\n"))}
${section(
  c.skills.heading,
  skillGroups
    .map((g) => `<p><strong>${escape(c.skills.groups[g.id])}:</strong> ${escape(g.skills.map((s) => s.name).join(", "))}</p>`)
    .join("\n"),
)}
${section(
  c.education.heading,
  `<article class="row"><p><strong>${escape(c.education.degree)}</strong> · ${escape(education.school)} · ${escape(c.education.location)}</p><p class="muted">${escape(c.education.completed)} · ${education.start} – ${education.end}</p></article>`,
)}
</body>
</html>`;
}
