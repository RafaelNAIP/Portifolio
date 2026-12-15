import type { ExperienceData, ProjectData } from "./types";

export const siteName = "Rafael Mesquita";

export const links = {
  linkedin: "https://www.linkedin.com/in/rafael-mesquita-9b8798193/",
  github: "https://github.com/RafaelNAIP",
  resume: "/CV_Rafael_Mesquita.pdf",
} as const;

export const experience: ExperienceData[] = [
  {
    id: "qat",
    company: "QAT Global",
    start: { year: 2023, month: 7 },
    end: null,
    tags: ["React Native", "Typescript", "Redux", "Expo", "Jest"],
  },
  {
    id: "supero",
    company: "Supero",
    start: { year: 2021, month: 10 },
    end: { year: 2023, month: 7 },
    tags: ["React", "NextJS", "React Native", "Jest", "Typescript", "React Testing Library", "Material UI", "WebSocket", "Micro-frontend", "AWS"],
  },
  {
    id: "elev",
    company: "Elev",
    start: { year: 2020, month: 9 },
    end: { year: 2021, month: 10 },
    tags: ["React", "React Native", "Typescript", "WebSocket", "NodeJS", "Postgress", "Play Store"],
  },
];

export const projects: ProjectData[] = [
  {
    id: "tower-defense",
    title: "React Tower Defense Game",
    logo: "/tower_defense_preview.png",
    tags: ["React", "TypeScript", "Vite", "Zustand", "Vitest", "Tailwind CSS"],
    live: "https://react-tower-defense-game.vercel.app",
    code: "https://github.com/RafaelNAIP/React-Tower-Defense-Game",
  },
  {
    id: "monorepo",
    title: "B2B Multi-Tenant Monorepo",
    logo: "/monorepo_preview.png",
    tags: ["Next.js", "RSC", "Server Actions", "Zod", "TypeScript", "Multi-tenant"],
    live: "https://monorepo-b2-b-multi-tenant.vercel.app",
    code: "https://github.com/RafaelNAIP/Monorepo-B2B-Multi-Tenant",
  },
  {
    id: "easyboardgame",
    title: "EasyBoardGame",
    logo: "/easyboardgame_preview.png",
    tags: ["Next.js", "TypeScript", "Claude API", "AI SDK", "Vitest", "i18n"],
    live: "https://easyboardgamevercelapp.vercel.app/en",
    code: "https://github.com/RafaelNAIP/EasyBoardGame",
  },
];
