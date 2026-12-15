export type Locale = "en" | "pt";

export type ExperienceId = "qat" | "supero" | "elev";
export type ProjectId = "tower-defense" | "monorepo" | "easyboardgame";

/** Everything in here is language-neutral: names, links, tags, dates. */
export interface MonthYear {
  year: number;
  month: number; // 1-12
}

export interface ExperienceData {
  id: ExperienceId;
  company: string;
  start: MonthYear;
  end: MonthYear | null; // null = current job
  tags: string[];
}

export interface ProjectData {
  id: ProjectId;
  title: string;
  logo: string;
  tags: string[];
  live: string;
  code: string;
}

/** Everything in here is translated. */
export interface Content {
  meta: { title: string; description: string };
  months: string[]; // 12 short month names
  present: string;
  header: {
    linkedinLabel: string;
    githubLabel: string;
    resume: string;
    otherLanguageShort: string;
    otherLanguageName: string;
  };
  about: { heading: string; role: string; photoAlt: string; paragraphs: [string, string] };
  experience: {
    heading: string;
    items: Record<ExperienceId, { role: string; description: string }>;
  };
  projects: {
    heading: string;
    liveLabel: string;
    codeLabel: string;
    items: Record<ProjectId, { description: string }>;
  };
  footer: string;
}
