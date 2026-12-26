export type Locale = "en" | "pt";

export type ExperienceId = "ilia" | "qat" | "supero" | "elev";
export type ProjectId = "easyboardgame" | "monorepo" | "yourview" | "android" | "tower-defense";
export type HighlightId = "ilia-flows" | "ilia-bff" | "ilia-ai" | "qat-redux" | "qat-bugs" | "qat-review" | "elev-playstore" | "elev-mentoring";
export type EngagementId = "engie-transmission" | "engie-pv" | "nestle";
export type SkillGroupId = "frontend" | "mobile" | "backend" | "ai" | "quality";

/** Everything in here is language-neutral: names, links, tags, dates, numbers. */
export interface MonthYear {
  year: number;
  month: number; // 1-12
}

/** A result worth showing. `metric` is the number that gets the milestone color. */
export interface Highlight<Id extends string> {
  id: Id;
  metric?: string;
}

export interface ExperienceData {
  id: ExperienceId;
  company: string;
  /** The title on the contract (same in both languages). */
  role: string;
  start: MonthYear;
  end: MonthYear | null; // null = current job
  highlights: Highlight<HighlightId>[];
  engagements?: (Highlight<EngagementId> & { client: string })[];
}

export interface ProjectData {
  id: ProjectId;
  title: string;
  /** Screenshot of the public site, 16:9. Projects without a public site have `art` instead. */
  image?: string;
  /** Initials drawn with the site tokens, for projects with no site to capture. */
  art?: string;
  tags: string[];
  live?: string;
  code?: string;
  status?: "building";
}

export interface SkillData {
  name: string;
  usedIn: (ExperienceId | ProjectId)[];
}

export interface SkillGroup {
  id: SkillGroupId;
  skills: SkillData[];
}

/** Everything in here is translated. */
export interface Content {
  meta: { title: string; description: string };
  months: string[]; // 12 short month names
  present: string;
  header: {
    skipLink: string;
    linkedinLabel: string;
    githubLabel: string;
    themeLabel: string;
    otherLanguageShort: string;
    otherLanguageName: string;
  };
  trail: { label: string; home: string };
  hero: { title: string; support: string; projectsCta: string; resumeCta: string };
  caseStudy: {
    tagline: string;
    ragStatus: string;
    chat: {
      caption: string;
      game: string;
      question: string;
      answer: string;
      sourceLabel: string;
      note: string;
    };
    compare: {
      heading: string;
      caption: string;
      fullManual: string;
      metric: string;
      tokens: string;
      correct: string;
      costCold: string;
      time: string;
      about: string;
      conclusion: string;
      failures: string;
    };
  };
  projects: {
    heading: string;
    liveLabel: string;
    codeLabel: string;
    buildingLabel: string;
    techLabel: string;
    items: Record<ProjectId, { description: string }>;
  };
  experience: {
    heading: string;
    clientsLabel: string;
    items: Record<ExperienceId, { summary: string }>;
    highlights: Record<HighlightId, string>;
    engagements: Record<EngagementId, string>;
  };
  skills: {
    heading: string;
    intro: string;
    usedIn: string;
    groups: Record<SkillGroupId, string>;
  };
  education: { heading: string; degree: string; location: string; completed: string };
  contact: { heading: string; intro: string; emailLabel: string; photoAlt: string };
  footer: string;
  /** Only the PDF resume (`npm run resume`) uses these; it takes everything else from above. */
  resume: { title: string; summaryHeading: string; projectsHeading: string };
}
