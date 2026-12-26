import type { ExperienceData, ProjectData, SkillGroup } from "./types";

export const siteName = "Rafael Mesquita";

export const links = {
  site: "https://rafaelmesquita.vercel.app",
  linkedin: "https://www.linkedin.com/in/rafael-mesquita-9b8798193/",
  github: "https://github.com/RafaelNAIP",
  resume: { en: "/Rafael_Mesquita_Resume_EN.pdf", pt: "/Rafael_Mesquita_CV_PT.pdf" },
  email: "rafael.diasmm2000@gmail.com",
} as const;

export const experience: ExperienceData[] = [
  {
    id: "ilia",
    company: "Ilia",
    role: "Senior React Developer",
    start: { year: 2026, month: 1 },
    end: null,
    highlights: [{ id: "ilia-flows" }, { id: "ilia-bff" }, { id: "ilia-ai" }],
  },
  {
    id: "qat",
    company: "QAT Global",
    role: "Mobile Developer",
    start: { year: 2023, month: 7 },
    end: { year: 2026, month: 1 },
    highlights: [
      { id: "qat-redux", metric: "35%" },
      { id: "qat-bugs", metric: "15+" },
      { id: "qat-review" },
    ],
  },
  {
    id: "supero",
    company: "Supero",
    role: "Software Development Engineer",
    start: { year: 2021, month: 10 },
    end: { year: 2023, month: 7 },
    highlights: [],
    engagements: [
      { id: "engie-transmission", client: "Engie" },
      { id: "engie-pv", client: "Engie" },
      { id: "nestle", client: "Nestlé", metric: "90%" },
    ],
  },
  {
    id: "elev",
    company: "Elev",
    role: "Software Engineer",
    start: { year: 2020, month: 9 },
    end: { year: 2021, month: 10 },
    highlights: [{ id: "elev-playstore" }, { id: "elev-mentoring" }],
  },
];

export const projects: ProjectData[] = [
  {
    id: "easyboardgame",
    title: "EasyBoardGame",
    image: "/projects/easyboardgame.png",
    tags: ["Next.js", "TypeScript", "Claude API", "AI SDK", "RAG", "pgvector", "Vitest"],
    live: "https://easyboardgamevercelapp.vercel.app/en",
    code: "https://github.com/RafaelNAIP/EasyBoardGame",
  },
  {
    id: "monorepo",
    title: "B2B Multi-Tenant Monorepo",
    image: "/projects/monorepo.png",
    tags: ["Next.js", "Prisma", "MongoDB", "SSE", "Zod", "TypeScript", "Multi-tenant"],
    live: "https://monorepo-b2-b-multi-tenant.vercel.app",
    code: "https://github.com/RafaelNAIP/Monorepo-B2B-Multi-Tenant",
  },
  {
    id: "yourview",
    title: "Yourview",
    art: "YV",
    tags: ["Angular", "NestJS", "PostgreSQL", "Nx", "Vitest", "Mutation testing"],
    status: "building",
  },
  {
    id: "android",
    title: "EasyBoardGame Android",
    art: "EBG",
    tags: ["Kotlin", "Jetpack Compose", "Material 3", "Android Keystore"],
    code: "https://github.com/RafaelNAIP/EasyBoardGame-Android",
  },
  {
    id: "tower-defense",
    title: "React Tower Defense Game",
    image: "/projects/tower-defense.png",
    tags: ["React", "TypeScript", "Vite", "Zustand", "Vitest", "Tailwind CSS"],
    live: "https://react-tower-defense-game.vercel.app",
    code: "https://github.com/RafaelNAIP/React-Tower-Defense-Game",
  },
];

/** Short names, used where a skill says where it was used. */
export const placeNames: Record<string, string> = {
  ilia: "Ilia",
  qat: "QAT Global",
  supero: "Supero",
  elev: "Elev",
  easyboardgame: "EasyBoardGame",
  monorepo: "B2B Monorepo",
  yourview: "Yourview",
  android: "EasyBoardGame Android",
  "tower-defense": "Tower Defense",
};

/**
 * EasyBoardGame case study.
 * Numbers: docs/decisions/rag-vs-full-context.md of the EasyBoardGame repository (2026-12-23,
 * 6: Siege, the 83 standalone questions, Haiku 5.5, same prompt and same grader). Full manual:
 * 3 rounds. RAG: 4 rounds. Tokens and costs are per question. The cold cache cost is calculated
 * from the prices and the measured tokens; everything else was measured.
 * The chat is a real rule of the example game (manuais/exemplo/clean.md, "3. Turno", p. 3).
 */
export const caseStudy = {
  chat: { section: "3", page: 3 },
  evals: {
    questions: 83,
    fullContext: { rounds: 3, tokens: 50_016, passed: 238, total: 249, coldUsd: 0.0064, warmUsd: 0.0008, medianSeconds: 1.8 },
    rag: { rounds: 4, tokens: 8_965, passed: 320, total: 332, coldUsd: 0.0012, warmUsd: 0.001, medianSeconds: 3.4 },
  },
} as const;

/** Each skill points to where it was used: a job or a project. */
export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    skills: [
      { name: "Claude API", usedIn: ["easyboardgame"] },
      { name: "AI SDK", usedIn: ["easyboardgame"] },
      { name: "RAG", usedIn: ["easyboardgame"] },
      { name: "Prompt caching", usedIn: ["easyboardgame"] },
      { name: "Evals", usedIn: ["easyboardgame"] },
      { name: "GitHub Copilot", usedIn: ["ilia"] },
    ],
  },
  {
    id: "backend",
    skills: [
      { name: "Node.js", usedIn: ["elev", "yourview"] },
      { name: "NestJS", usedIn: ["ilia", "yourview"] },
      { name: "PostgreSQL", usedIn: ["elev", "easyboardgame", "yourview"] },
      { name: "Prisma", usedIn: ["monorepo"] },
      { name: "MongoDB", usedIn: ["monorepo"] },
      { name: "WebSocket", usedIn: ["supero", "elev"] },
      { name: "SSE", usedIn: ["monorepo"] },
      { name: "Python", usedIn: ["easyboardgame"] },
      { name: "AWS", usedIn: ["supero"] },
    ],
  },
  {
    id: "frontend",
    skills: [
      { name: "React", usedIn: ["ilia", "supero", "elev", "easyboardgame", "tower-defense"] },
      { name: "Next.js", usedIn: ["supero", "easyboardgame", "monorepo"] },
      { name: "TypeScript", usedIn: ["ilia", "qat", "elev", "easyboardgame", "monorepo", "yourview", "tower-defense"] },
      { name: "Angular", usedIn: ["yourview"] },
      { name: "Redux", usedIn: ["qat", "elev"] },
      { name: "Nx", usedIn: ["ilia", "yourview"] },
      { name: "Module Federation", usedIn: ["ilia"] },
    ],
  },
  {
    id: "mobile",
    skills: [
      { name: "React Native", usedIn: ["qat", "supero", "elev"] },
      { name: "Expo", usedIn: ["qat"] },
      { name: "Kotlin", usedIn: ["android"] },
      { name: "Jetpack Compose", usedIn: ["android"] },
    ],
  },
  {
    id: "quality",
    skills: [
      { name: "TDD/BDD", usedIn: ["supero", "easyboardgame", "monorepo", "yourview"] },
      { name: "Jest", usedIn: ["ilia", "qat", "supero"] },
      { name: "Vitest", usedIn: ["easyboardgame", "monorepo", "yourview", "tower-defense"] },
      { name: "React Testing Library", usedIn: ["supero"] },
      { name: "Cucumber", usedIn: ["supero"] },
      { name: "Playwright", usedIn: ["monorepo", "yourview"] },
      { name: "Mutation testing", usedIn: ["easyboardgame", "yourview"] },
      { name: "Micro-frontends", usedIn: ["ilia", "supero"] },
      { name: "Code review", usedIn: ["qat"] },
    ],
  },
];

export const education = {
  school: "Universidade Federal de Pernambuco (UFPE)",
  start: 2019,
  end: 2025,
} as const;
