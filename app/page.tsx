import { ExperienceCards } from "@/components/experience-cards";
import { ProjectCard } from "@/components/project-card";
import { PortifolioHeader } from "@/components/portifolio-header";
import { AboutSection } from "@/components/about-section";

export default function Home() {

  return (
    <div className="min-h-screen">
      <PortifolioHeader />

      <div className="h-full w-full flex items-center mt-10 lg:mt-20 flex-col px-4 lg:px-0">
        <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 font-[family-name:var(--font-playfair)]">
          About Me
        </h2>
        {/* <div className="w-[90%] 2xl:w-[90%] xl:w-[80%] max-w-6xl min-h-[400px] lg:h-150 border border-gray-300 rounded-md bg-[#ffffff] bg-card shadow-sm"> */}
        <AboutSection />
        <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 font-[family-name:var(--font-playfair)] mt-16 lg:mt-20">
          Experience
        </h2>
        <ExperienceCards isFirstCard={false} experienceInfo={{ 
          companyName: 'QAT Global',
          description: 'Developed and implement mobile features aligned with business requirements and optimizing using React Native, Redux, Typescript and Expo.', 
          tags: ['React Native', 'Typescript', 'Redux', 'Expo', 'Jest'], 
          time: { start: '2022', end: 'Present' }, 
          title: 'Mobile Engineer (React Native)' }}  
        />
        <ExperienceCards experienceInfo={{ 
          companyName: 'Supero', 
          description: 'Contributed to 4 enterprise projects, where I introduced testing practices, optimized micro-frontend architectures, implemented real-time features using React, React Native, Next with Javascript and Typescript', 
          tags: ['React', 'NextJS', 'React Native', 'Jest', 'Typescript', 'React Testing Library', 'Material UI', 'WebSocket', 'Micro-frontend', 'AWS'], 
          time: { start: '2021', end: '2023' }, 
          title: 'Senior Frontend Developer' 
          }} 
          />
        <ExperienceCards experienceInfo={{ 
          companyName: 'Elev', 
          description: 'Designed and implemented a health tech application that delivers food based on user preferences and allergies, using React Native, React, Redux and Typescript', 
          tags: ['React', 'React Native', 'Typescript', 'WebSocket', 'NodeJS', 'Postgress', 'Play Store'], 
          time: { start: '2020', end: '2021' }, 
          title: 'Fullstack Developer' 
          }} />
        <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-12 font-[family-name:var(--font-playfair)] mt-20 lg:mt-30">
          Project
        </h2>
        <div className="grid w-full min-h-[400px] lg:h-150 grid-cols-1 lg:grid-cols-3 gap-6 px-4 lg:pl-26">
          <ProjectCard
          cardProject={{
            title: 'React Tower Defense Game',
            description: 'A game made 100% using React/Next with typescript, with a tower defense game feature and accessebility features including keyboard and reduced motion',
            logo: '/tower_defense_preview.png',
            tags: ['React', 'NextJS', 'Jest', 'Vercel', 'Tailwind CSS'],
            projectLink: 'https://react-tower-defen-git-10449b-rafael-mesquitas-projects-f9d47783.vercel.app?_vercel_share=KNxCV3hb75unq7JYu0lHwoigtoyHt1LE',
            githubLink: 'https://github.com/RafaelNAIP/React-Tower-Defense-Game',
          }}
          />
          <ProjectCard
          cardProject={{
            title: 'B2B Multi-Tenant Monorepo',
            description: 'A modular B2B multi-tenant platform (admin panel, client portal and a shared Design System) built with Next.js App Router, React Server Components, secure Server Actions with Zod validation and WCAG 2.1 AA accessibility',
            logo: '/monorepo_preview.png',
            tags: ['Next.js', 'RSC', 'Server Actions', 'Zod', 'TypeScript', 'Multi-tenant'],
            projectLink: 'https://monorepo-b2-b-multi-tenant-qqcee6gca.vercel.app/demo/auth?_vercel_share=JpVBEQOxByWUU8nv6ztVIYnbRwRNupDn',
            githubLink: 'https://github.com/RafaelNAIP/Monorepo-B2B-Multi-Tenant',
          }}
          />
          <ProjectCard
          cardProject={{
            title: 'EasyBoardGame',
            description: 'An open-source chatbot that answers board game rule questions using only the official rulebook, citing the section and page. Built test-first with Next.js and the Claude API, with prompt caching, a bring-your-own-key model, automated answer evals and a Portuguese/English interface',
            logo: '/easyboardgame_preview.png',
            tags: ['Next.js', 'TypeScript', 'Claude API', 'AI SDK', 'Vitest', 'i18n'],
            projectLink: 'https://easyboardgamevercelapp.vercel.app/en',
            githubLink: 'https://github.com/RafaelNAIP/EasyBoardGame',
          }}
          />
        </div>
        <footer className="border-t border-t-gray-300 h-20 lg:h-25 w-full mt-20 lg:mt-30 flex items-center justify-center px-4">
          <p className="text-sm lg:text-base text-center">© 2025 Rafael Mesquita. Built with Next.js and Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
}
