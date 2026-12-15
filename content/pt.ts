import type { Content } from "./types";

export const pt: Content = {
  meta: {
    title: "Rafael Mesquita | Engenheiro de Software",
    description:
      "Engenheiro de software com foco em React, React Native, Next.js e produtos de IA. Projetos, experiência e currículo.",
  },
  months: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
  present: "Atual",
  header: {
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    resume: "Currículo",
    otherLanguageShort: "EN",
    otherLanguageName: "English",
  },
  about: {
    heading: "Sobre mim",
    role: "Desenvolvedor Frontend Sênior",
    photoAlt: "Rafael Mesquita - Foto de perfil",
    paragraphs: [
      "Sou engenheiro de software com experiência em React e React Native, criando aplicações escaláveis e de alto desempenho. Nos últimos seis anos, atuei em projetos de logística, energia e saúde, sempre entregando soluções alinhadas aos objetivos do negócio. Meu foco é escrever código de fácil manutenção, adotar práticas de teste e otimizar o desempenho para garantir sistemas confiáveis. Gosto de resolver problemas complexos, de grandes refatorações a restaurar problemas críticos em produção sob prazos apertados.",
      "Além do desenvolvimento, valorizo a colaboração e a mentoria, ajudando os times a seguir boas práticas e a melhorar a qualidade do código. Introduzi fluxos de TDD/BDD, simplifiquei pipelines de CI/CD e liderei a entrega de aplicações corporativas antes do prazo. Para mim, desenvolver software é criar sistemas resilientes e de impacto, que realmente apoiem usuários e negócios. Me dou bem em ambientes onde inovação e praticidade andam juntas.",
    ],
  },
  experience: {
    heading: "Experiência",
    items: {
      qat: {
        role: "Engenheiro Mobile (React Native)",
        description:
          "Desenvolvi e implementei funcionalidades mobile alinhadas aos requisitos do negócio, otimizando com React Native, Redux, Typescript e Expo.",
      },
      supero: {
        role: "Desenvolvedor Frontend Sênior",
        description:
          "Contribuí em 4 projetos corporativos, nos quais introduzi práticas de teste, otimizei arquiteturas de micro-frontends e implementei funcionalidades em tempo real com React, React Native e Next, usando Javascript e Typescript",
      },
      elev: {
        role: "Desenvolvedor Fullstack",
        description:
          "Projetei e implementei um aplicativo de saúde que entrega refeições de acordo com as preferências e alergias do usuário, usando React Native, React, Redux e Typescript",
      },
    },
  },
  projects: {
    heading: "Projetos",
    liveLabel: "Ao vivo",
    codeLabel: "Código",
    items: {
      "tower-defense": {
        description:
          "Um jogo de tower defense feito com React e TypeScript, com controles por teclado e suporte a movimento reduzido",
      },
      monorepo: {
        description:
          "Uma plataforma B2B multi-tenant modular (painel administrativo, portal do cliente e um Design System compartilhado) feita com Next.js App Router, React Server Components, Server Actions seguras com validação Zod e acessibilidade WCAG 2.1 AA",
      },
      easyboardgame: {
        description:
          "Um chatbot open source que responde dúvidas sobre regras de jogos de tabuleiro usando apenas o manual oficial, citando a seção e a página. Feito com testes primeiro em Next.js e na API do Claude, com prompt caching, modelo de chave própria (bring-your-own-key), avaliações automáticas das respostas e interface em português e inglês",
      },
    },
  },
  footer: "© 2025 Rafael Mesquita. Feito com Next.js e Tailwind CSS.",
};
