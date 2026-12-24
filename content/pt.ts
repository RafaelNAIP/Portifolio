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
    skipLink: "Pular para o conteúdo",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    themeLabel: "Tema Noite",
    otherLanguageShort: "EN",
    otherLanguageName: "English",
  },
  trail: { label: "Seções da página", home: "Início" },
  hero: {
    title: "Engenheiro fullstack. Faço produtos com IA que mostram a fonte",
    support:
      "Mais de seis anos levando React e React Native para produção. Agora construo com a Claude API, RAG, Next.js e NestJS, com testes primeiro e evals antes de opiniões.",
    projectsCta: "Ver os projetos",
    resumeCta: "Baixar currículo",
  },
  caseStudy: {
    tagline: "Um chatbot de manuais que mostra de onde vem cada resposta",
    ragStatus:
      "O RAG está no ar desde dezembro de 2026, só na primeira pergunta sobre o manual mais longo. As outras perguntas usam o manual inteiro.",
    chat: {
      caption: "Conversa de exemplo",
      game: "Jogo de exemplo, manual fictício",
      question: "Posso comprar cartas e jogar uma carta no mesmo turno?",
      answer:
        "Não. No seu turno você faz exatamente uma ação: comprar 2 cartas, jogar 1 carta pagando o custo em moedas ou descansar e ganhar 2 moedas. Então não dá para comprar cartas e jogar uma carta no mesmo turno.",
      sourceLabel: "Fonte",
      note: "Um exemplo fixo, escrito a partir de uma regra real do jogo de exemplo. Nenhum modelo é chamado nesta página.",
    },
    compare: {
      heading: "Manual inteiro ou RAG?",
      caption: "Medido em 83 perguntas sobre um manual real, com o Claude Haiku 5.5: 4 rodadas com RAG e 3 com o manual inteiro.",
      fullManual: "Manual inteiro",
      metric: "Medida",
      tokens: "Tokens de entrada por pergunta",
      correct: "Respostas certas",
      costCold: "Custo por pergunta, cache frio (calculado)",
      time: "Tempo mediano",
      about: "cerca de",
      conclusion:
        "O RAG gastou 82% menos tokens e custa cerca de 80% menos com o cache frio, o que é comum num site com pouco tráfego. Com o cache quente o manual inteiro sai mais barato (US$ 0,0008 contra US$ 0,001 por pergunta), e ele responde mais rápido. A diferença de acerto é pequena e pode ser sorte. Por isso, o RAG só está ligado onde compensa.",
      failures:
        "O RAG ficou desligado até passar no gabarito em duas rodadas seguidas. Nas conversas, a falta de contexto às vezes fazia o bot voltar atrás de uma resposta certa. Por isso, da segunda pergunta em diante ele lê o manual inteiro.",
    },
  },
  projects: {
    heading: "Outros projetos",
    liveLabel: "Ao vivo",
    codeLabel: "Código",
    buildingLabel: "Em construção",
    techLabel: "Tecnologias",
    items: {
      easyboardgame: {
        description:
          "Um chatbot open source que responde dúvidas sobre regras de jogos de tabuleiro usando apenas o manual oficial, e mostra a seção e a página para você conferir. Feito com testes primeiro em Next.js e na API do Claude, com prompt caching, teste grátis ou chave própria, avaliações automáticas das respostas e interface em português e inglês.",
      },
      monorepo: {
        description:
          "Uma plataforma B2B em que os dados de cada empresa ficam isolados dos das outras: painel administrativo e portal do cliente em Next.js, Prisma com MongoDB e conversas em tempo real com SSE. 598 testes, escritos antes do código.",
      },
      yourview: {
        description:
          "Um site de reviews de jogos em que a nota pesa mais quando quem avalia prova que jogou. Angular e NestJS com PostgreSQL e testes de mutação. Ainda sendo feito.",
      },
      android: {
        description:
          "O app Android nativo do EasyBoardGame: um chat por jogo, com a resposta chegando em partes e o selo da fonte. A chave da API fica cifrada no aparelho, com o Android Keystore. Ainda não há APK publicado.",
      },
      "tower-defense": {
        description:
          "Um jogo de tower defense feito com React e TypeScript, com controles por teclado e suporte a movimento reduzido",
      },
    },
  },
  experience: {
    heading: "Experiência",
    clientsLabel: "Clientes",
    items: {
      ilia: {
        summary: "Frontend do MVP de uma fintech, com negociação de ações e planejamento de aposentadoria, em React, TypeScript e NestJS.",
      },
      qat: {
        summary: "Funcionalidades mobile em React Native com Redux, Expo e Jest, alinhadas aos requisitos do negócio.",
      },
      supero: {
        summary:
          "Três projetos corporativos: introduzi práticas de teste, melhorei arquiteturas de micro-frontends e construí funcionalidades em tempo real.",
      },
      elev: {
        summary:
          "Um app de saúde que entrega comida conforme as preferências e as alergias de cada pessoa: React Native no app do cliente, React na plataforma do fornecedor, com Node e Postgres.",
      },
    },
    highlights: {
      "ilia-flows": "Construí fluxos críticos: integração segura de contas, verificação de dados e gerenciamento de perfil.",
      "ilia-bff": "Liguei micro-frontends a um backend-for-frontend (BFF) com Nx e Module Federation.",
      "ilia-ai":
        "Acelerei o desenvolvimento em mais de 50% usando Claude e GitHub Copilot em protótipos, correções e testes com Jest, e simulei os contratos do BFF para destravar o frontend.",
      "qat-redux": "mais rápido no app, após uma grande refatoração do Redux que removeu lógica redundante e simplificou o estado.",
      "qat-bugs": "bugs críticos de produção resolvidos em 2 dias, trabalhando sozinho, para restabelecer as operações essenciais dos clientes.",
      "qat-review": "Revisão de código dos colegas, para manter a consistência com a arquitetura.",
      "elev-playstore": "MVP publicado e mantido na Play Store.",
      "elev-mentoring": "Mentoria de um estagiário nos padrões do projeto e em boas práticas de código.",
    },
    engagements: {
      "engie-transmission": "Transmissão de energia. Os primeiros testes automatizados que o projeto já teve, com TDD e BDD.",
      "engie-pv": "PV. Assim que entrei, corrigi o Webpack, que impedia o time inteiro de testar e entregar. Depois, MVP testado e entregue antes do prazo, em arquitetura de micro-frontends.",
      nestle: "menos retrabalho no app React Native que liderei do zero, offline-first para não perder dados.",
    },
  },
  skills: {
    heading: "Habilidades",
    intro: "Agrupadas por uso. Abaixo de cada uma, onde usei.",
    usedIn: "Usada em",
    groups: {
      frontend: "Frontend e web",
      mobile: "Apps mobile",
      backend: "Backend, dados e nuvem",
      ai: "IA",
      quality: "Testes e práticas",
    },
  },
  education: {
    heading: "Formação",
    degree: "Bacharelado em Sistemas de Informação",
    location: "Recife, PE, Brasil",
    completed: "Concluído",
  },
  contact: {
    heading: "Contato",
    intro: "Quer conversar sobre uma vaga ou um projeto? Escreva para mim.",
    emailLabel: "E-mail",
    photoAlt: "Rafael Mesquita - Foto de perfil",
  },
  footer: "© 2026 Rafael Mesquita. Feito com Next.js e Tailwind CSS.",
  resume: { title: "Currículo", summaryHeading: "Resumo", projectsHeading: "Projetos pessoais" },
};
