import type { Content } from "./types";

export const en: Content = {
  meta: {
    title: "Rafael Mesquita | Software Engineer",
    description:
      "Software engineer working with React, React Native, Next.js and AI products. Projects, experience and resume.",
  },
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  present: "Present",
  header: {
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    resume: "Resume",
    otherLanguageShort: "PT",
    otherLanguageName: "Português",
  },
  about: {
    heading: "About Me",
    role: "Senior Frontend Developer",
    photoAlt: "Rafael Mesquita - Profile Photo",
    paragraphs: [
      "I am a software engineer with expertise in React and React Native, building scalable and high-performance applications. Over the past six years, I’ve worked on projects in logistics, energy, and healthcare, always delivering solutions aligned with business goals. My focus is on writing maintainable code, implementing testing practices, and optimizing performance to ensure reliable systems. I enjoy solving complex problems, from large-scale refactors to restoring critical production issues under tight deadlines.",
      "Beyond development, I value collaboration and mentoring, helping teams follow best practices and improve code quality. I’ve introduced TDD/BDD workflows, streamlined CI/CD pipelines, and led the delivery of enterprise applications ahead of schedule. For me, software development is about creating resilient and impactful systems that truly support users and businesses. I thrive in environments where innovation and practicality work hand in hand.",
    ],
  },
  experience: {
    heading: "Experience",
    items: {
      qat: {
        role: "Mobile Engineer (React Native)",
        description:
          "Developed and implement mobile features aligned with business requirements and optimizing using React Native, Redux, Typescript and Expo.",
      },
      supero: {
        role: "Senior Frontend Developer",
        description:
          "Contributed to 4 enterprise projects, where I introduced testing practices, optimized micro-frontend architectures, implemented real-time features using React, React Native, Next with Javascript and Typescript",
      },
      elev: {
        role: "Fullstack Developer",
        description:
          "Designed and implemented a health tech application that delivers food based on user preferences and allergies, using React Native, React, Redux and Typescript",
      },
    },
  },
  projects: {
    heading: "Projects",
    liveLabel: "Live",
    codeLabel: "Code",
    items: {
      "tower-defense": {
        description:
          "A tower defense game built with React and TypeScript, with keyboard controls and reduced motion support",
      },
      monorepo: {
        description:
          "A modular B2B multi-tenant platform (admin panel, client portal and a shared Design System) built with Next.js App Router, React Server Components, secure Server Actions with Zod validation and WCAG 2.1 AA accessibility",
      },
      easyboardgame: {
        description:
          "An open-source chatbot that answers board game rule questions using only the official rulebook, citing the section and page. Built test-first with Next.js and the Claude API, with prompt caching, a bring-your-own-key model, automated answer evals and a Portuguese/English interface",
      },
    },
  },
  footer: "© 2025 Rafael Mesquita. Built with Next.js and Tailwind CSS.",
};
