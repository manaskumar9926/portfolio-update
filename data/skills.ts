export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'DevOps & Cloud'
  | 'Tools'
  | 'AI & GenAI'

export type ExperienceLevel =
  | 'Core Skill'
  | 'Experienced'
  | 'Working Knowledge'
  | 'Learning'

export interface ProjectReference {
  id: 'floweraura' | 'livspace' | 'ugaoo' | 'amoeba'
  name: string
  url: string
  summary: string
}

export interface SkillNode {
  id: string
  name: string
  /** Optional concise pill label for the desktop constellation canvas */
  shortName?: string
  category: SkillCategory
  /** Honest label — update anytime directly in data/skills.ts */
  level: ExperienceLevel
  description: string
  /** Related skill IDs highlighted and linked in the network graph */
  related: string[]
  /** Verified project IDs from components/work.tsx only */
  projects: ProjectReference['id'][]
  /** Normalized coordinates (0–100) for the desktop network canvas */
  x: number
  y: number
}

export const SKILL_CATEGORIES: ('All Skills' | SkillCategory)[] = [
  'All Skills',
  'Frontend',
  'Backend',
  'Database',
  'DevOps & Cloud',
  'Tools',
  'AI & GenAI',
]

export const VERIFIED_PROJECTS: Record<ProjectReference['id'], ProjectReference> = {
  floweraura: {
    id: 'floweraura',
    name: 'FlowerAura',
    url: 'https://www.floweraura.com',
    summary: 'E-commerce platform with real-time inventory sync.',
  },
  livspace: {
    id: 'livspace',
    name: 'Livspace',
    url: 'https://www.livspace.com',
    summary: 'Browser-based 3D interior design tool.',
  },
  ugaoo: {
    id: 'ugaoo',
    name: 'Ugaoo',
    url: 'https://www.ugaoo.com',
    summary: 'Headless Next.js D2C storefront and scheduler API.',
  },
  amoeba: {
    id: 'amoeba',
    name: 'Amoeba Productions',
    url: 'https://www.amoebaproductions.in',
    summary: 'React & Node.js ERP portal for bookings and assets.',
  },
}

export const SKILLS_DATA: SkillNode[] = [
  // ── Frontend (col 1) ──────────────────────────────────────────────────────
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Building SEO-ready full-stack web apps with the App Router, Server Components, ISR, and optimized media delivery.',
    related: ['react', 'typescript', 'tailwind', 'nodejs', 'ai-chatbots'],
    projects: ['floweraura', 'ugaoo'],
    x: 11,
    y: 17,
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Developing modular UI architectures, interactive workflows, custom hooks, and responsive client experiences.',
    related: ['nextjs', 'javascript', 'typescript', 'tailwind', 'socketio'],
    projects: ['livspace', 'amoeba'],
    x: 23,
    y: 26,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    level: 'Experienced',
    description:
      'Writing type-safe frontend components, shared API contracts, and maintainable backend codebases.',
    related: ['nextjs', 'react', 'javascript', 'nodejs'],
    projects: [],
    x: 11,
    y: 36,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Modern ES6+ JavaScript powering both interactive browser interfaces and asynchronous Node.js services.',
    related: ['react', 'typescript', 'nodejs', 'html5'],
    projects: [],
    x: 22,
    y: 47,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Crafting consistent design systems, responsive layouts, and clean dark/light UI surfaces efficiently.',
    related: ['nextjs', 'react', 'css3', 'html5'],
    projects: ['ugaoo'],
    x: 11,
    y: 58,
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Semantic markup, accessible landmarks, structured headings, and SEO-friendly document architecture.',
    related: ['css3', 'tailwind', 'javascript'],
    projects: [],
    x: 21,
    y: 69,
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Flexbox, Grid, responsive typography, subtle transitions, and reduced-motion-aware styling.',
    related: ['html5', 'tailwind'],
    projects: [],
    x: 10,
    y: 80,
  },

  // ── Backend (col 2 upper) ─────────────────────────────────────────────────
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    level: 'Core Skill',
    description:
      'Building scalable backend applications, REST APIs, real-time services, and production server-side workflows.',
    related: ['express', 'rest-api', 'socketio', 'mongodb', 'redis', 'rabbitmq', 'bullmq', 'react', 'nextjs', 'llm-integration'],
    projects: ['floweraura', 'livspace', 'amoeba'],
    x: 45,
    y: 30,
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend',
    level: 'Core Skill',
    description:
      'Structuring RESTful services, middleware pipelines, validation, authentication, and error handling.',
    related: ['nodejs', 'rest-api', 'mongodb'],
    projects: ['amoeba'],
    x: 37,
    y: 44,
  },
  {
    id: 'rest-api',
    name: 'REST APIs',
    category: 'Backend',
    level: 'Core Skill',
    description:
      'Designing predictable API endpoints, payload validation, rate limiting, and clean frontend-backend contracts.',
    related: ['nodejs', 'express', 'mongodb', 'redis', 'nextjs', 'openai-api'],
    projects: [],
    x: 50,
    y: 44,
  },
  {
    id: 'socketio',
    name: 'Socket.io',
    category: 'Backend',
    level: 'Experienced',
    description:
      'Enabling bidirectional real-time updates, live notifications, and event-driven communication.',
    related: ['nodejs', 'react', 'redis'],
    projects: [],
    x: 39,
    y: 17,
  },

  // ── Database (col 3 upper) ────────────────────────────────────────────────
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    level: 'Core Skill',
    description:
      'Schema modeling, indexing, aggregation pipelines, and Mongoose-backed persistence for web applications.',
    related: ['nodejs', 'express', 'rest-api', 'redis'],
    projects: ['floweraura', 'amoeba'],
    x: 65,
    y: 18,
  },
  {
    id: 'redis',
    name: 'Redis',
    category: 'Database',
    level: 'Experienced',
    description:
      'Caching hot queries, managing sessions, supporting rate limiting, and backing job queues.',
    related: ['nodejs', 'bullmq', 'mongodb', 'socketio', 'rest-api'],
    projects: [],
    x: 65,
    y: 31,
  },

  // ── DevOps & Cloud (col 3 lower) ──────────────────────────────────────────
  {
    id: 'aws',
    name: 'AWS',
    category: 'DevOps & Cloud',
    level: 'Experienced',
    description:
      'Deploying and supporting web applications, storage, and cloud infrastructure for production workloads.',
    related: ['docker', 'cicd', 'nodejs', 'nextjs'],
    projects: ['floweraura', 'ugaoo'],
    x: 65,
    y: 57,
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'DevOps & Cloud',
    level: 'Experienced',
    description:
      'Containerizing Node.js and full-stack services for consistent development and deployment environments.',
    related: ['aws', 'cicd', 'nodejs'],
    projects: [],
    x: 65,
    y: 70,
  },
  {
    id: 'cicd',
    name: 'CI/CD',
    category: 'DevOps & Cloud',
    level: 'Working Knowledge',
    description:
      'Automating linting, type checks, builds, and repeatable deployment workflows.',
    related: ['docker', 'aws', 'github', 'git'],
    projects: [],
    x: 65,
    y: 83,
  },

  // ── Tools & Queues (col 2 lower) ──────────────────────────────────────────
  {
    id: 'rabbitmq',
    name: 'RabbitMQ',
    category: 'Tools',
    level: 'Experienced',
    description:
      'Asynchronous message brokering to decouple background tasks and handle peak event spikes reliably.',
    related: ['nodejs', 'kafka', 'bullmq'],
    projects: [],
    x: 35,
    y: 66,
  },
  {
    id: 'kafka',
    name: 'Kafka',
    category: 'Tools',
    level: 'Working Knowledge',
    description:
      'Event streaming concepts and pub-sub pipelines for high-throughput service communication.',
    related: ['nodejs', 'rabbitmq'],
    projects: [],
    x: 43,
    y: 77,
  },
  {
    id: 'bullmq',
    name: 'BullMQ',
    category: 'Tools',
    level: 'Experienced',
    description:
      'Redis-backed job queues for scheduled tasks, retries, and background processing in Node.js.',
    related: ['redis', 'nodejs', 'rabbitmq'],
    projects: [],
    x: 50,
    y: 66,
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    level: 'Core Skill',
    description:
      'Version control workflows, clean branching, code reviews, and conflict resolution.',
    related: ['github', 'cicd'],
    projects: [],
    x: 33,
    y: 88,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    level: 'Core Skill',
    description:
      'Repository collaboration, pull requests, issue tracking, and automated deployment checks.',
    related: ['git', 'cicd'],
    projects: [],
    x: 49,
    y: 88,
  },

  // ── AI & GenAI (col 4 — learning-stage, separated from core stack) ────────
  {
    id: 'python',
    name: 'Python',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Building foundational familiarity with Python for scripting, LLM tooling, and AI ecosystem libraries.',
    related: ['langchain', 'langgraph', 'generative-ai', 'openai-api'],
    projects: [],
    x: 80,
    y: 16,
  },
  {
    id: 'generative-ai',
    name: 'Generative AI',
    shortName: 'GenAI',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Exploring how large language models and generative workflows enhance modern full-stack web applications.',
    related: ['llm-integration', 'prompt-engineering', 'rag', 'python'],
    projects: [],
    x: 91,
    y: 23,
  },
  {
    id: 'openai-api',
    name: 'OpenAI API',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Experimenting with OpenAI chat completions, structured outputs, embeddings, and API integration patterns.',
    related: ['llm-integration', 'prompt-engineering', 'rest-api', 'python'],
    projects: [],
    x: 80,
    y: 31,
  },
  {
    id: 'llm-integration',
    name: 'LLM Integration',
    shortName: 'LLM APIs',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Learning reliable patterns for connecting LLM endpoints to Node.js and Next.js backends with validation and guardrails.',
    related: ['openai-api', 'generative-ai', 'nodejs', 'rag', 'ai-chatbots'],
    projects: [],
    x: 91,
    y: 39,
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    shortName: 'Prompt Eng.',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Practicing structured system prompts, few-shot examples, and output formatting for more consistent model responses.',
    related: ['generative-ai', 'openai-api', 'llm-integration', 'ai-chatbots'],
    projects: [],
    x: 80,
    y: 47,
  },
  {
    id: 'rag',
    name: 'RAG (Retrieval-Augmented Generation)',
    shortName: 'RAG',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Studying chunking, embeddings, and retrieval pipelines to ground LLM answers in custom documents and knowledge bases.',
    related: ['langchain', 'llm-integration', 'generative-ai', 'ai-chatbots'],
    projects: [],
    x: 91,
    y: 55,
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Exploring chains, prompt templates, document loaders, and tool calling for LLM-powered applications.',
    related: ['langgraph', 'rag', 'python', 'openai-api'],
    projects: [],
    x: 80,
    y: 63,
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Learning stateful, graph-based multi-step orchestration for agentic AI workflows.',
    related: ['langchain', 'ai-automation', 'python'],
    projects: [],
    x: 91,
    y: 71,
  },
  {
    id: 'ai-chatbots',
    name: 'AI Chatbots',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Exploring conversational UI patterns, streaming responses, and context management in React and Next.js.',
    related: ['llm-integration', 'rag', 'prompt-engineering', 'nextjs'],
    projects: [],
    x: 80,
    y: 79,
  },
  {
    id: 'ai-automation',
    name: 'AI Workflow Automation',
    shortName: 'AI Automation',
    category: 'AI & GenAI',
    level: 'Learning',
    description:
      'Investigating how LLMs can automate repetitive backend tasks, summarization, triage, and API orchestration.',
    related: ['langgraph', 'langchain', 'llm-integration', 'nodejs'],
    projects: [],
    x: 88,
    y: 89,
  },
]

export const CATEGORY_CLUSTER_LABELS: {
  category: SkillCategory
  label: string
  x: number
  y: number
}[] = [
  { category: 'Frontend', label: 'Frontend', x: 16, y: 7 },
  { category: 'Backend', label: 'Backend', x: 43, y: 7 },
  { category: 'Database', label: 'Database', x: 65, y: 7 },
  { category: 'DevOps & Cloud', label: 'DevOps & Cloud', x: 65, y: 46 },
  { category: 'Tools', label: 'Tools & Queues', x: 43, y: 56 },
  { category: 'AI & GenAI', label: 'AI & GenAI', x: 85, y: 7 },
]
