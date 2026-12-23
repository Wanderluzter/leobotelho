import { PERSONA_URL } from '../persona';
import { demoFor } from './demos';

export type ProjectCategory = 'Data & ML' | 'AI apps' | 'Side projects';
export type ProjectStatus = 'Completed' | 'In progress' | 'Prototype';

/** A screenshot shown in the project's gallery. Put the file in public/projects/<slug>/. */
export interface ProjectImage {
  /** Path from the public folder, e.g. '/projects/neos/feed.png'. */
  src: string;
  /** Short description of the image, in English and Portuguese. */
  alt: { en: string; pt: string };
}

/** A live version of the app that visitors can open or run inside the page. */
export interface ProjectDemo {
  /** Full https address of the running app. */
  url: string;
  /**
   * true: the app runs inside the project page (in a frame).
   * false: only an "open in a new tab" button is shown. Use false when the
   * app's site does not allow being embedded in other sites.
   */
  embed: boolean;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: ProjectCategory;
  repo: string;
  status: ProjectStatus;
  year: string;
  /** Portuguese version of the texts. A missing title falls back to the English one. */
  pt: {
    title?: string;
    summary: string;
    description: string;
    highlights: string[];
  };
  /** Optional screenshots for the gallery. */
  images?: ProjectImage[];
  /** Optional live demo. */
  demo?: ProjectDemo;
}

const GH = 'https://github.com/Wanderluzter/';

export const projects: Project[] = [
  {
    slug: 'passos-magicos',
    title: 'Passos Mágicos: Pedra Drop Risk',
    summary: 'MLOps pipeline on Databricks that flags which students are likely to drop a Pedra level next year, served on a Model Serving endpoint.',
    description:
      'Datathon of the FIAP Tech Challenge 5, with data from the Passos Mágicos association. Right after the yearly PEDE assessment closes, the model flags which students have a higher chance of dropping to a lower Pedra level (Quartzo, Ágata, Ametista, Topázio) the next year, so the team can plan preventive support. The full cycle runs on Databricks Free Edition: bronze, silver and gold Delta tables, leak-free student-year pairs, temporal validation, MLflow tracking, a quality gate fixed before training, Unity Catalog registry, a Model Serving endpoint and prediction monitoring. The trained candidates (logistic regression and gradient boosting) failed the gate against the distance-to-cut baseline on validation, so the served version is that rule, and the rejected model stays registered only for traceability. The live demo runs the served rule in the browser, with synthetic examples and aggregate metrics only: no student data and no call to Databricks. The page is in Portuguese.',
    highlights: [
      'Quality gate set before training; candidates rejected, the winning baseline is what gets served',
      'Temporal validation (2022→23 train, 2023→24 validation, 2024→25 test) with PR-AUC as the main metric',
      'Unity Catalog registry, Model Serving endpoint with input validation, and prediction monitoring',
      'Browser simulator of the served rule, checked against the Python implementation',
    ],
    tags: ['Databricks', 'MLflow', 'Unity Catalog', 'Model Serving', 'scikit-learn', 'Delta Lake'],
    category: 'Data & ML',
    repo: GH + 'passos-magicos-mlops',
    status: 'In progress',
    year: '2026',
    pt: {
      title: 'Passos Mágicos: risco de queda de Pedra',
      summary: 'Pipeline de MLOps na Databricks que aponta quais alunos têm mais chance de cair de Pedra no ano seguinte, servido num endpoint de Model Serving.',
      description: 'Datathon do Tech Challenge 5 da FIAP, com dados da Associação Passos Mágicos. Logo após o fechamento do PEDE, o modelo aponta quais alunos têm mais chance de cair para uma Pedra inferior (Quartzo, Ágata, Ametista, Topázio) no ano seguinte, para a equipe planejar acompanhamento preventivo. O ciclo completo roda na Databricks Free Edition: tabelas Delta bronze, silver e gold, pares aluno-ano sem vazamento, validação temporal, tracking no MLflow, quality gate fixado antes do treino, registro no Unity Catalog, endpoint de Model Serving e monitoramento das previsões. Os candidatos treinados (regressão logística e gradient boosting) foram reprovados no gate contra o baseline da distância ao corte na validação, então a versão servida é essa regra, e o modelo reprovado fica registrado só para rastreabilidade. A demo ao vivo roda a regra servida no navegador, com exemplos sintéticos e métricas agregadas: nenhum dado de aluno e nenhuma chamada à Databricks.',
      highlights: [
        'Quality gate fixado antes do treino; candidatos reprovados, e o baseline vencedor é o que vai para produção',
        'Validação temporal (treino 2022→23, validação 2023→24, teste 2024→25) com PR-AUC como métrica principal',
        'Registro no Unity Catalog, endpoint de Model Serving com validação de entrada e monitoramento',
        'Simulador da regra servida no navegador, conferido contra a implementação em Python',
      ],
    },
    ...demoFor('passos-magicos'),
  },
  {
    slug: 'customer-voice-rag',
    title: 'Customer Voice Analytics (RAG)',
    summary: 'Managers ask questions in plain language and get answers grounded in ~99k real e-commerce reviews.',
    description:
      'A question-and-answer tool over about 99,000 customer reviews from the Olist e-commerce dataset. Answers come only from real reviews, using retrieval-augmented generation (RAG), and the quality of the answers is evaluated. FIAP Tech Challenge. The search, the vector index and the LLM need a server, so the live demo opens the recorded answers of the full pipeline for the example questions, with evidence and citations, plus the dashboard over the whole base; new questions need the app running with its API. The app is in Portuguese.',
    highlights: [
      'Retrieval over ~99k reviews, so every answer is grounded in real customer text',
      'Natural-language questions aimed at non-technical managers',
      'Answer quality evaluation',
    ],
    tags: ['Python', 'LLM', 'RAG'],
    category: 'Data & ML',
    repo: GH + 'tech-challenge-4',
    status: 'Completed',
    year: '2026',
    pt: {
      summary: "Gestores fazem perguntas em linguagem natural e recebem respostas baseadas em ~99 mil avaliações reais de e-commerce.",
      description: "Ferramenta de perguntas e respostas sobre cerca de 99 mil avaliações de clientes do dataset de e-commerce da Olist. As respostas vêm apenas de avaliações reais, usando geração aumentada por recuperação (RAG), e a qualidade das respostas é avaliada. Tech Challenge da FIAP. A busca, o índice vetorial e o LLM precisam de servidor, então a demo ao vivo abre as respostas gravadas do pipeline completo para as perguntas de exemplo, com evidências e citações, além do dashboard sobre a base inteira; perguntas novas precisam do app rodando com a API.",
      highlights: [
        "Recuperação sobre ~99 mil avaliações, então toda resposta se apoia em texto real de clientes",
        "Perguntas em linguagem natural, pensadas para gestores não técnicos",
        "Avaliação da qualidade das respostas",
      ],
    },
    ...demoFor('customer-voice-rag'),
  },
  {
    slug: 'predictive-nps',
    title: 'Predictive NPS',
    summary: 'Finds which operational factors drive customer satisfaction and predicts NPS before the survey.',
    description:
      'Exploratory analysis of the operational drivers of customer satisfaction, such as delivery delays and support contacts, plus a model that predicts NPS. The results are turned into recommendations for logistics and customer service. FIAP Tech Challenge.',
    highlights: [
      'Exploratory data analysis of satisfaction drivers',
      'Predictive model built with scikit-learn',
      'Findings translated into business recommendations',
    ],
    tags: ['Python', 'pandas', 'scikit-learn'],
    category: 'Data & ML',
    repo: GH + 'techchallenge1',
    status: 'Completed',
    year: '2026',
    pt: {
      title: "NPS Preditivo",
      summary: "Descobre quais fatores operacionais movem a satisfação do cliente e prevê o NPS antes da pesquisa.",
      description: "Análise exploratória dos fatores operacionais da satisfação do cliente, como atrasos na entrega e contatos com o suporte, mais um modelo que prevê o NPS. Os resultados viram recomendações para logística e atendimento. Tech Challenge da FIAP.",
      highlights: [
        "Análise exploratória dos fatores de satisfação",
        "Modelo preditivo construído com scikit-learn",
        "Achados traduzidos em recomendações de negócio",
      ],
    },
    ...demoFor('predictive-nps'),
  },
  {
    slug: 'literacy-data-pipeline',
    title: 'Literacy Data Pipeline',
    summary: 'Cloud pipeline that joins INEP education data with territorial and socioeconomic sources.',
    description:
      'Design of a cloud data pipeline that combines INEP education data with territorial and socioeconomic sources: ingestion, standardization, an analytical layer, monitoring and cost control. FIAP Tech Challenge.',
    highlights: [
      'Ingestion and standardization of public education data',
      'Analytical layer ready for BI and ML',
      'Monitoring and cost control',
    ],
    tags: ['BigQuery', 'Cloud', 'Data modeling'],
    category: 'Data & ML',
    repo: GH + 'techchallenge2',
    status: 'Completed',
    year: '2026',
    pt: {
      title: "Pipeline de Dados de Alfabetização",
      summary: "Pipeline em nuvem que junta dados educacionais do INEP com fontes territoriais e socioeconômicas.",
      description: "Desenho de um pipeline de dados em nuvem que combina dados educacionais do INEP com fontes territoriais e socioeconômicas: ingestão, padronização, camada analítica, monitoramento e controle de custos. Tech Challenge da FIAP.",
      highlights: [
        "Ingestão e padronização de dados públicos de educação",
        "Camada analítica pronta para BI e ML",
        "Monitoramento e controle de custos",
      ],
    },
    ...demoFor('literacy-data-pipeline'),
  },
  {
    slug: 'literacy-prediction',
    title: 'Literacy Prediction',
    summary: "ML model that predicts literacy outcomes from the pipeline's analytical layer.",
    description:
      'A machine learning model that predicts literacy outcomes in Brazil, built on the analytical layer of the Literacy Data Pipeline. FIAP Tech Challenge.',
    highlights: ['Builds on the Literacy Data Pipeline', 'Supervised model built with scikit-learn'],
    tags: ['Python', 'scikit-learn'],
    category: 'Data & ML',
    repo: GH + 'tech-challenge-fase3',
    status: 'In progress',
    year: '2026',
    pt: {
      title: "Previsão de Alfabetização",
      summary: "Modelo de ML que prevê resultados de alfabetização a partir da camada analítica do pipeline.",
      description: "Modelo de machine learning que prevê resultados de alfabetização no Brasil, construído sobre a camada analítica do Pipeline de Dados de Alfabetização. Tech Challenge da FIAP.",
      highlights: [
        "Construído sobre o Pipeline de Dados de Alfabetização",
        "Modelo supervisionado feito com scikit-learn",
      ],
    },
    ...demoFor('literacy-prediction'),
  },
  {
    slug: 'neos',
    title: 'neos',
    summary: 'News pipeline: collects RSS feeds, an LLM classifies each story and a dashboard shows it all.',
    description:
      'Collects news from RSS feeds and extracts the full text. An LLM (through OpenRouter) writes a summary and tags each story with subject, sentiment, intent and a verifiability label with confidence. The web app is laid out like a newspaper, in light and dark editions: the newest story is the headline, the rest flows in columns, a ticker shows the latest headlines and each story gets a verification stamp. It also has charts with filters, a calendar with a daily digest, an agent that suggests and validates new sources, and keyword alerts. Frontend and FastAPI backend deploy together on Vercel as two services. The live demo uses a temporary database, so it may open empty until someone presses "Atualizar notícias" (update news), and a full run can take a few minutes. The app itself is in Portuguese.',
    highlights: [
      'LLM classification: summary, sentiment, intent and verifiability',
      'Source-discovery agent that checks every suggested feed before showing it',
      'Dashboard with filters, calendar and keyword alerts',
    ],
    tags: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'LLM', 'Vercel'],
    category: 'AI apps',
    repo: GH + 'neos',
    status: 'Prototype',
    year: '2026',
    pt: {
      summary: "Pipeline de notícias: coleta feeds RSS, um LLM classifica cada matéria e um dashboard mostra tudo.",
      description: "Coleta notícias de feeds RSS e extrai o texto completo. Um LLM (via OpenRouter) escreve um resumo e marca cada matéria com assunto, sentimento, intenção e um rótulo de verificabilidade com confiança. O app web tem cara de jornal, em edição clara e noturna: a matéria mais recente vira manchete, o resto segue em colunas, uma faixa mostra as últimas manchetes e cada matéria ganha um carimbo de verificação. Também tem gráficos com filtros, calendário com resumo diário, um agente que sugere e valida novas fontes e alertas por palavra-chave. Frontend e backend FastAPI sobem juntos na Vercel como dois serviços. A demo ao vivo usa um banco temporário, então pode abrir vazia até alguém clicar em \"Atualizar notícias\", e uma rodada completa pode levar alguns minutos.",
      highlights: [
        "Classificação por LLM: resumo, sentimento, intenção e verificabilidade",
        "Agente de descoberta de fontes que checa cada feed sugerido antes de mostrar",
        "Dashboard com filtros, calendário e alertas por palavra-chave",
      ],
    },
    demo: { url: 'https://neos-teal.vercel.app/', embed: true },
  },
  {
    slug: 'uplook',
    title: 'Uplook',
    summary: 'Researches a product on the web before you buy: prices, official specs, reviews, a score, comparison and price alerts.',
    description:
      'Type a product and get a dossier: stores sorted by price with the cheapest highlighted, technical specs taken from the brand\'s official site when possible, what reviews say with pros and cons, a score from 0 to 10, who it is best for and a verdict. It compares 2 to 6 products in one table, marking the best price, the best score and the specs that differ, and keeps price alerts with a suggested target. Recent dossiers reopen without new calls. Uses LLMs with web search through OpenRouter with your own key, which goes straight from your browser to OpenRouter. Without a key, the live demo shows an example dossier and comparison with fictional products. The app itself is in Portuguese. Formerly Prod. Analyzer.',
    highlights: [
      'Stores sorted by price, with the cheapest highlighted',
      'Specs prioritised from the official brand site, plus a score and verdict',
      'Side-by-side comparison of up to 6 products and price alerts',
    ],
    tags: ['React', 'Vite', 'LLM', 'Web search', 'OpenRouter'],
    category: 'AI apps',
    repo: GH + 'prod-analyzer',
    status: 'Prototype',
    year: '2026',
    pt: {
      summary: "Pesquisa um produto na web antes da compra: preços, especificações oficiais, avaliações, nota, comparação e alertas de preço.",
      description: "Digite um produto e receba um dossiê: lojas ordenadas por preço com a mais barata destacada, especificações técnicas tiradas do site oficial da marca quando possível, o que as avaliações dizem com prós e contras, uma nota de 0 a 10, para quem vale a pena e um parecer. Compara de 2 a 6 produtos numa tabela só, marcando o melhor preço, a melhor nota e as especificações que diferem, e mantém alertas de preço com alvo sugerido. Dossiês recentes reabrem sem nova consulta. Usa LLMs com busca na web via OpenRouter com a sua própria chave, que vai direto do seu navegador para a OpenRouter. Sem chave, a demo ao vivo mostra um dossiê e uma comparação de exemplo com produtos fictícios. Antes se chamava Prod. Analyzer.",
      highlights: [
        "Lojas ordenadas por preço, com a mais barata destacada",
        "Especificações priorizadas do site oficial da marca, com nota e parecer",
        "Comparação lado a lado de até 6 produtos e alertas de preço",
      ],
    },
    demo: { url: 'https://prod-analyzer.vercel.app/', embed: true },
  },
  {
    slug: 'eschool',
    title: 'Eschool',
    summary: 'Personal learning encyclopedia: 14 subjects, AI-generated tests and a 3D lab, running live in the browser.',
    description:
      'A personal learning environment: an encyclopedia with 14 subjects and 193 topics, a lesson per topic, and tests with AI-generated questions (multiple choice, true or false, short answer and essay) followed by a five-layer analysis of what you know. Each subject has its own AI tutor agent, coordinated by an orchestrator. Learning paths are timelines, per subject and one general timeline that links the subjects. It also has a glossary, a calculator, a world map, a periodic table and a Lab with a 3D museum and physics and chemistry benches. Static HTML, CSS and JavaScript; the AI features use your own OpenRouter key.',
    highlights: [
      'AI tutor agent per subject, coordinated by an orchestrator',
      'AI-generated tests with a five-layer knowledge analysis and spaced review',
      'Timeline learning paths and a 3D lab with physics and chemistry benches',
    ],
    tags: ['JavaScript', 'LLM agents', 'OpenRouter', 'three.js'],
    category: 'AI apps',
    repo: GH + 'eschool',
    status: 'Prototype',
    year: '2026',
    pt: {
      summary: "Enciclopédia pessoal de estudo: 14 matérias, testes gerados por IA e um laboratório 3D, rodando ao vivo no navegador.",
      description: "Ambiente pessoal de aprendizado: uma enciclopédia com 14 matérias e 193 temas, lição por tema e testes com perguntas geradas por IA (múltipla escolha, verdadeiro ou falso, resposta curta e dissertativa), seguidos de uma análise do que você sabe em cinco camadas. Cada matéria tem seu agente tutor de IA, coordenados por um orquestrador. As trilhas são linhas do tempo, por matéria e uma geral que liga as matérias. Tem ainda glossário, calculadora, mapa-múndi, tabela periódica e um Laboratório com museu 3D e bancadas de física e química. HTML, CSS e JavaScript estáticos; os recursos de IA usam a sua própria chave da OpenRouter.",
      highlights: [
        "Agente tutor de IA por matéria, coordenados por um orquestrador",
        "Testes gerados por IA com análise do conhecimento em cinco camadas e revisão espaçada",
        "Trilhas em linha do tempo e laboratório 3D com bancadas de física e química",
      ],
    },
    demo: { url: 'https://eschool-psi.vercel.app/', embed: true },
  },
  {
    slug: 'hearth',
    title: 'Hearth',
    summary: 'Household manager for the whole family, with an AI butler that acts inside every module, running live in the browser.',
    description:
      'One place for a household: people and pets, chores with recurrence and an effort-balance report, a calendar, a shared grocery list, bills read from a photo by AI, smart devices and a drag-and-drop floor plan. The Butler assistant uses tools to create tasks, update groceries and the calendar, control devices and mark bills as paid. Child accounts never see bills or documents. The live demo opens a sample household saved only in your own browser; the Butler and bill reading need an API backend, so they do not answer there.',
    highlights: [
      'AI assistant with tool use across the whole app',
      'Bill capture from a photo',
      'Role-based access for child accounts',
    ],
    tags: ['React', 'Tailwind', 'Vite', 'LLM tool use'],
    category: 'AI apps',
    repo: GH + 'home',
    status: 'Prototype',
    year: '2026',
    pt: {
      summary: "Gestor da casa para a família toda, com um mordomo de IA que age dentro de todos os módulos, rodando ao vivo no navegador.",
      description: "Um só lugar para a casa: pessoas e pets, tarefas com recorrência e relatório de divisão de esforço, calendário, lista de compras compartilhada, contas lidas de uma foto por IA, dispositivos inteligentes e uma planta da casa com arrastar e soltar. O assistente Mordomo usa ferramentas para criar tarefas, atualizar compras e o calendário, controlar dispositivos e marcar contas como pagas. Contas de crianças nunca veem contas ou documentos. A demo ao vivo abre uma casa de exemplo guardada só no seu navegador; o Mordomo e a leitura de contas precisam de um backend com a API, então não respondem nela.",
      highlights: [
        "Assistente de IA com uso de ferramentas no app inteiro",
        "Leitura de contas a partir de uma foto",
        "Acesso por papel para contas de crianças",
      ],
    },
    demo: { url: 'https://home-omega-lovat.vercel.app/', embed: true },
  },
  {
    slug: 'nihongo',
    title: 'Nihongo',
    summary: 'Study platform for my Japanese course: classes, assignments and practice the teacher can follow, running live in the browser.',
    description:
      'The study and practice platform inside my Japanese classes, following the lesson order of the course. Students practice hiragana, katakana (with animated stroke order), vocabulary from lessons 1 to 25 and particles, with spaced repetition. The teacher area has classes with links to the video lesson and the Discord group, assignments, homework and tests with grades, and a lesson schedule; every practice answer is saved to the student\'s account, so the teacher sees who practiced, what each class gets wrong most and how many words each student mastered per lesson. Python API on Vercel with Postgres, temporary passwords that must be changed first and a login attempt limit kept in the database. Accounts are only for my students, so the live window opens on the sign-in screen; the "Estudar sem entrar" (study without signing in) button opens the practice for anyone, saved only in your own browser. The app itself is in Portuguese.',
    highlights: [
      'Practice answers saved per student and visible to the teacher, by class and by lesson',
      'Classes, assignments, grades and a lesson schedule with video and Discord links',
      'Spaced repetition for kana, vocabulary and particles, also usable without an account',
    ],
    tags: ['JavaScript', 'Python', 'Postgres', 'Vercel'],
    category: 'Side projects',
    repo: GH + 'nihongo',
    status: 'In progress',
    year: '2026',
    pt: {
      summary: "Plataforma de estudo do meu curso de japonês: aulas, atividades e prática acompanhada pelo professor, rodando ao vivo no navegador.",
      description: "A plataforma de estudo e prática dentro das minhas aulas de japonês, seguindo a ordem das lições do curso. Os alunos praticam hiragana, katakana (com a ordem dos traços animada), vocabulário das lições 1 a 25 e partículas, com repetição espaçada. A área do professor tem turmas com o link da aula e do grupo no Discord, atividades, tarefas e provas com notas, e cronograma de aulas; cada resposta da prática fica na conta do aluno, então o professor vê quem praticou, o que cada turma mais erra e quantas palavras cada aluno domina por lição. API em Python na Vercel com Postgres, senha temporária que precisa ser trocada antes de tudo e limite de tentativas de login guardado no banco. As contas são só para os meus alunos, então a janela ao vivo abre na tela de entrada; \"Estudar sem entrar\" abre a prática para qualquer pessoa, guardada só no seu navegador.",
      highlights: [
        "Respostas da prática salvas por aluno e visíveis ao professor, por turma e por lição",
        "Turmas, atividades, notas e cronograma de aulas com links da aula e do Discord",
        "Repetição espaçada de kana, vocabulário e partículas, também sem conta",
      ],
    },
    demo: { url: 'https://nihongo-theta-seven.vercel.app/', embed: true },
  },
  {
    slug: 'mud',
    title: 'MUD (Ashwake)',
    summary: 'Multiplayer text RPG engine: the engine owns the rules, the AI only narrates.',
    description:
      'A campaign engine for a multiplayer text RPG. The game master defines the world, lore, classes, items, creatures, characters and how the AI behaves. The engine applies every rule (dice, hunger, combat, levels) and the AI, through OpenRouter, only narrates using what the game master allowed.',
    highlights: [
      'Game master console with world, classes, items and AI settings',
      'Deterministic rules engine, AI used only for narration',
      'Campaigns that players join with a code',
    ],
    tags: ['Node.js', 'Express', 'LLM'],
    category: 'Side projects',
    repo: GH + 'pj-mud',
    status: 'Prototype',
    year: '2026',
    pt: {
      summary: "Motor de RPG de texto multijogador: o motor cuida das regras, a IA só narra.",
      description: "Motor de campanhas para um RPG de texto multijogador. O mestre define o mundo, a lore, classes, itens, criaturas, personagens e como a IA se comporta. O motor aplica todas as regras (dados, fome, combate, níveis) e a IA, via OpenRouter, só narra usando o que o mestre permitiu.",
      highlights: [
        "Console do mestre com mundo, classes, itens e configurações da IA",
        "Motor de regras determinístico, IA usada só para narrar",
        "Campanhas em que os jogadores entram com um código",
      ],
    },
  },
  {
    slug: 'persona',
    title: 'Persona',
    summary: 'My writing app: a personal blog I write in from my computer or phone, with a block editor and login only for me.',
    description:
      'Where I write and publish. A landing page, a post list with filters and a page per post, built from blocks (text, image, gallery, video, quote, code, columns, button, HTML), each post with its own style. Only I can write: the studio sits behind a Supabase Auth login limited to one email, with a temporary password changed at first sign-in and a cap on failed attempts. Posts live in Supabase Postgres through Prisma, with row-level security closing the public API, and images and videos go straight to Supabase Storage with signed upload URLs. It installs on a phone as an app that opens in the studio and keeps the draft on the device while I type. A small embeddable page shows the latest posts on my About page.',
    highlights: [
      'Installable on the phone, with drafts kept on the device',
      'Login only for me: Supabase Auth, temporary password, attempt limit',
      'Block-based post editor with per-post styles',
      'Embedded on my About page',
    ],
    tags: ['Next.js', 'Supabase', 'Prisma', 'PWA', 'Tailwind'],
    category: 'Side projects',
    repo: GH + 'persona',
    status: 'In progress',
    year: '2026',
    pt: {
      summary: 'Meu app de escrita: um blog pessoal onde escrevo do computador ou do celular, com editor em blocos e login só meu.',
      description: 'Onde escrevo e publico. Página inicial, lista de posts com filtros e uma página por post, montada com blocos (texto, imagem, galeria, vídeo, citação, código, colunas, botão, HTML), cada post com estilo próprio. Só eu escrevo: o estúdio fica atrás de um login do Supabase Auth limitado a um e-mail, com senha temporária trocada no primeiro acesso e limite de tentativas erradas. Os posts ficam no Postgres do Supabase via Prisma, com RLS fechando a API pública, e imagens e vídeos vão direto para o Supabase Storage com URLs assinadas. Instala no celular como app que abre no estúdio e guarda o rascunho no aparelho enquanto escrevo. Uma página pequena para embutir mostra os últimos posts na minha página Sobre mim.',
      highlights: [
        'Instalável no celular, com rascunho guardado no aparelho',
        'Login só meu: Supabase Auth, senha temporária, limite de tentativas',
        'Editor de posts em blocos com estilo por post',
        'Embutido na minha página Sobre mim',
      ],
    },
    ...(PERSONA_URL ? { demo: { url: PERSONA_URL, embed: true } } : {}),
  },
];

export const categories: ProjectCategory[] = ['Data & ML', 'AI apps', 'Side projects'];

/** The project's texts in the chosen language. */
export function localize(project: Project, lang: 'en' | 'pt') {
  if (lang === 'pt') {
    return {
      title: project.pt.title ?? project.title,
      summary: project.pt.summary,
      description: project.pt.description,
      highlights: project.pt.highlights,
    };
  }
  return {
    title: project.title,
    summary: project.summary,
    description: project.description,
    highlights: project.highlights,
  };
}
