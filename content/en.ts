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
    skipLink: "Skip to content",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    themeLabel: "Night theme",
    otherLanguageShort: "PT",
    otherLanguageName: "Português",
  },
  trail: { label: "Page sections", home: "Home" },
  hero: {
    title: "Fullstack engineer building AI products people can check",
    support:
      "Over six years shipping React and React Native to production. Now building with the Claude API, RAG, Next.js and NestJS, with tests first and evals before opinions.",
    projectsCta: "See the projects",
    resumeCta: "Download resume",
  },
  caseStudy: {
    tagline: "A rulebook chatbot that shows where each answer comes from",
    ragStatus:
      "The RAG mode was built and evaluated, but it is not turned on in the live site: the live site uses the full manual.",
    chat: {
      caption: "Example conversation",
      game: "Example game, fictional rulebook",
      question: "Can I buy cards and play a card in the same turn?",
      answer:
        "No. On your turn you take exactly one action: buy 2 cards, play 1 card by paying its cost in coins, or rest and gain 2 coins. So you can't buy cards and play a card in the same turn.",
      sourceLabel: "Source",
      note: "A fixed example, written from a real rule of the sample game. No model is called on this page.",
    },
    compare: {
      heading: "Full manual or RAG?",
      caption: "Measured on 44 questions about one real rulebook, with Claude Haiku 5.5.",
      fullManual: "Full manual",
      metric: "Measure",
      tokens: "Input tokens per question",
      correct: "Checks passed",
      cost: "Cost of the 44 questions, warm cache",
      about: "about",
      conclusion:
        "The RAG used 83% fewer tokens, and the full manual stayed the default anyway: the RAG has not yet passed the answer checks in two rounds in a row. In the last two it got 43 of 44, one round passing and one failing, against 44 of 44 for the full manual.",
      failures:
        "The only failure in each of those rounds was wording: the answer mentioned “excerpts” to the user. None invented a rule.",
    },
  },
  projects: {
    heading: "Other projects",
    liveLabel: "Live",
    codeLabel: "Code",
    buildingLabel: "In construction",
    techLabel: "Technologies",
    items: {
      easyboardgame: {
        description:
          "An open-source chatbot that answers board game rule questions using only the official rulebook, and shows the section and page so you can check. Built test-first with Next.js and the Claude API, with prompt caching, a bring-your-own-key model, automated answer evals and a Portuguese/English interface.",
      },
      monorepo: {
        description:
          "A B2B platform where each company's data is isolated from the others: admin panel and client portal on Next.js, Prisma with MongoDB, and real-time threads with SSE. 598 tests, written test-first.",
      },
      yourview: {
        description:
          "A game review site where a review weighs more when the reviewer proves they played. Angular and NestJS on PostgreSQL, with mutation testing. Still being built.",
      },
      android: {
        description:
          "The native Android app of EasyBoardGame: a chat per game, with the answer arriving in parts and the source seal. The API key is stored encrypted on the device, with the Android Keystore. No APK published yet.",
      },
      "tower-defense": {
        description:
          "A tower defense game built with React and TypeScript, with keyboard controls and reduced motion support",
      },
    },
  },
  experience: {
    heading: "Experience",
    clientsLabel: "Clients",
    items: {
      ilia: {
        summary: "Frontend for a fintech MVP, covering stock trading and retirement planning, with React, TypeScript and NestJS.",
      },
      qat: {
        summary: "Mobile features in React Native with Redux, Expo and Jest, aligned with the business requirements.",
      },
      supero: {
        summary:
          "Three enterprise projects: I introduced testing practices, improved micro-frontend architectures and built real-time features.",
      },
      elev: {
        summary:
          "A health tech app that delivers food by each person's preferences and allergies: React Native for the client app, React for the vendor platform, with Node and Postgres.",
      },
    },
    highlights: {
      "ilia-flows": "Built critical user flows: secure account onboarding, data verification and profile management.",
      "ilia-bff": "Connected micro-frontends to a backend-for-frontend (BFF) with Nx and Module Federation.",
      "ilia-ai":
        "Sped up development by more than 50% using Claude and GitHub Copilot for prototyping, troubleshooting and Jest tests, and mocked the BFF contracts to unblock frontend work.",
      "qat-redux": "faster app after a large refactor that removed redundant Redux logic and simplified the state.",
      "qat-bugs": "critical production bugs fixed in 2 days, working alone, to restore essential client operations.",
      "qat-review": "Code review of teammates' work, to keep it consistent with the architecture.",
      "elev-playstore": "Released and maintained the MVP on the Play Store.",
      "elev-mentoring": "Mentored an intern in the project's patterns and good coding practices.",
    },
    engagements: {
      "engie-transmission": "Power transmission. The first automated tests the project ever had, with TDD and BDD.",
      "engie-pv": "PV. Right after joining, fixed the Webpack setup that was blocking the whole team from testing and delivering. Then delivered a tested MVP ahead of schedule, in a micro-frontend architecture.",
      nestle: "less rework in the React Native app I led from scratch, offline-first so no data is lost.",
    },
  },
  skills: {
    heading: "Skills",
    intro: "Grouped by use. Under each one, where I used it.",
    usedIn: "Used in",
    groups: {
      frontend: "Frontend and web",
      mobile: "Mobile apps",
      backend: "Backend, data and cloud",
      ai: "AI",
      quality: "Testing and practices",
    },
  },
  education: {
    heading: "Education",
    degree: "Bachelor of Information Systems",
    location: "Recife, PE, Brazil",
    completed: "Completed",
  },
  contact: {
    heading: "Contact",
    intro: "Want to talk about a role or a project? Write to me.",
    emailLabel: "Email",
    photoAlt: "Rafael Mesquita - Profile Photo",
  },
  footer: "© 2026 Rafael Mesquita. Built with Next.js and Tailwind CSS.",
  resume: { title: "Resume", summaryHeading: "Summary", projectsHeading: "Personal projects" },
};
