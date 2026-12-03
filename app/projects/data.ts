export type ProjectCategory = 'Data & ML' | 'AI apps' | 'Side projects';

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: ProjectCategory;
  repo: string;
  status: 'Completed' | 'In progress' | 'Prototype';
  year: string;
}

const GH = 'https://github.com/Wanderluzter/';

export const projects: Project[] = [
  {
    slug: 'customer-voice-rag',
    title: 'Customer Voice Analytics (RAG)',
    summary: 'Managers ask questions in plain language and get answers grounded in ~99k real e-commerce reviews.',
    description:
      'A question-and-answer tool over about 99,000 customer reviews from the Olist e-commerce dataset. Answers come only from real reviews, using retrieval-augmented generation (RAG), and the quality of the answers is evaluated. FIAP Tech Challenge.',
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
  },
  {
    slug: 'neos',
    title: 'neos',
    summary: 'News pipeline: collects RSS feeds, an LLM classifies each story and a dashboard shows it all.',
    description:
      'Collects news from RSS feeds and extracts the full text. An LLM (through OpenRouter) writes a summary and tags each story with subject, sentiment, intent and a verifiability label with confidence. A web dashboard has a feed, charts with filters, a calendar with a daily digest, an agent that suggests and validates new sources, and keyword alerts.',
    highlights: [
      'LLM classification: summary, sentiment, intent and verifiability',
      'Source-discovery agent that checks every suggested feed before showing it',
      'Dashboard with filters, calendar and keyword alerts',
    ],
    tags: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'LLM'],
    category: 'AI apps',
    repo: GH + 'neos',
    status: 'Prototype',
    year: '2026',
  },
  {
    slug: 'prod-analyzer',
    title: 'Prod. Analyzer',
    summary: 'Researches a product on the web: prices, official specs, reviews, comparison and price alerts.',
    description:
      'Type a product and get a "dossier": prices across stores with links, technical specs taken from the brand\'s official site when possible, a review summary with pros and cons, and a score from 0 to 10. It compares 2 to 6 products side by side and keeps price alerts. Uses LLMs with web search through OpenRouter.',
    highlights: [
      'Prices from several stores, with links',
      'Specs prioritised from the official brand site',
      'Side-by-side comparison of up to 6 products and price alerts',
    ],
    tags: ['React', 'LLM', 'Web search'],
    category: 'AI apps',
    repo: GH + 'prod-analyzer',
    status: 'Prototype',
    year: '2026',
  },
  {
    slug: 'eschool',
    title: 'Eschool',
    summary: 'Learning platform with AI tutor agents, a glossary, learning paths and study tools.',
    description:
      'A multidisciplinary learning platform. An orchestrator agent routes questions to subject tutors (Math, History, Philosophy) that teach in a Socratic way. It has a glossary with a page per term, learning paths built as prerequisite graphs, practice activities, a notepad, and tools: a calculator, an interactive world map and a periodic table.',
    highlights: [
      'Orchestrator and subject-specialist AI agents',
      'Learning paths as prerequisite graphs, with activities',
      'World map and periodic table built from public datasets',
    ],
    tags: ['JavaScript', 'LLM agents', 'OpenRouter'],
    category: 'AI apps',
    repo: GH + 'eschool',
    status: 'Prototype',
    year: '2026',
  },
  {
    slug: 'hearth',
    title: 'Hearth',
    summary: 'Household manager with an AI butler that can act inside every module.',
    description:
      'One place for a household: people and pets, chores with recurrence and an effort-balance report, a calendar, a shared grocery list, bills read from a photo by AI, smart devices and a drag-and-drop floor plan. The Butler assistant uses tools to create tasks, update groceries and the calendar, control devices and mark bills as paid. Child accounts never see bills or documents.',
    highlights: [
      'AI assistant with tool use across the whole app',
      'Bill capture from a photo',
      'Role-based access for child accounts',
    ],
    tags: ['React', 'Tailwind', 'LLM tool use'],
    category: 'AI apps',
    repo: GH + 'home',
    status: 'Prototype',
    year: '2026',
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
  },
  {
    slug: 'persona',
    title: 'Persona',
    summary: 'Personal blog with a block-based post editor and an admin studio.',
    description:
      'A personal blog with a landing page, a post list with filters and a page per post. Posts are built from blocks (text, image, gallery, video, quote, code, columns, button, HTML) and each post has its own style. Includes an admin studio behind login, RSS and a sitemap.',
    highlights: ['Block-based post editor', 'Admin studio with authentication', 'RSS feed and sitemap'],
    tags: ['Next.js', 'Prisma', 'NextAuth', 'Tailwind'],
    category: 'Side projects',
    repo: GH + 'persona',
    status: 'Prototype',
    year: '2026',
  },
  {
    slug: 'nihongo',
    title: 'Nihongo',
    summary: 'Desktop app to study Japanese based on Minna no Nihongo I.',
    description: 'A desktop app for studying Japanese, following the Minna no Nihongo I textbook, packaged with Tauri.',
    highlights: ['Organised by the lessons of Minna no Nihongo I', 'Runs as a desktop app with Tauri'],
    tags: ['Tauri', 'Rust', 'JavaScript'],
    category: 'Side projects',
    repo: GH + 'nihongo',
    status: 'Prototype',
    year: '2026',
  },
];

export const categories: ProjectCategory[] = ['Data & ML', 'AI apps', 'Side projects'];
