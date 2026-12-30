export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'DevOps & Cloud'
  | 'Tools'

export type ExperienceLevel =
  | 'Core Skill'
  | 'Experienced'
  | 'Working Knowledge'

export interface ProjectReference {
  id: 'floweraura' | 'livspace' | 'ugaoo' | 'amoeba'
  name: string
  url: string
  summary: string
}

export interface SkillNode {
  id: string
  name: string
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
  // ── Frontend (left cluster) ───────────────────────────────────────────────
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    level: 'Core Skill',
    description:
      'Building SEO-ready full-stack web apps with the App Router, Server Components, ISR, and optimized media delivery.',
    related: ['react', 'typescript', 'tailwind', 'nodejs'],
    projects: ['floweraura', 'ugaoo'],
    x: 19,
    y: 22,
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
    x: 31,
    y: 35,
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
    x: 14,
    y: 42,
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
    x: 24,
    y: 54,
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
    y: 63,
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
    x: 22,
    y: 74,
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
    y: 82,
  },

  // ── Backend (center cluster) ──────────────────────────────────────────────
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    level: 'Core Skill',
    description:
      'Building scalable backend applications, REST APIs, real-time services, and production server-side workflows.',
    related: ['express', 'rest-api', 'socketio', 'mongodb', 'redis', 'rabbitmq', 'bullmq', 'react', 'nextjs'],
    projects: ['floweraura', 'livspace', 'amoeba'],
    x: 50,
    y: 38,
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
    x: 45,
    y: 55,
  },
  {
    id: 'rest-api',
    name: 'REST APIs',
    category: 'Backend',
    level: 'Core Skill',
    description:
      'Designing predictable API endpoints, payload validation, rate limiting, and clean frontend-backend contracts.',
    related: ['nodejs', 'express', 'mongodb', 'redis', 'nextjs'],
    projects: [],
    x: 58,
    y: 53,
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
    x: 43,
    y: 23,
  },

  // ── Database (top-right cluster) ──────────────────────────────────────────
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    level: 'Core Skill',
    description:
      'Schema modeling, indexing, aggregation pipelines, and Mongoose-backed persistence for web applications.',
    related: ['nodejs', 'express', 'rest-api', 'redis'],
    projects: ['floweraura', 'amoeba'],
    x: 76,
    y: 25,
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
    x: 84,
    y: 41,
  },

  // ── DevOps & Cloud (bottom-right cluster) ─────────────────────────────────
  {
    id: 'aws',
    name: 'AWS',
    category: 'DevOps & Cloud',
    level: 'Experienced',
    description:
      'Deploying and supporting web applications, storage, and cloud infrastructure for production workloads.',
    related: ['docker', 'cicd', 'nodejs', 'nextjs'],
    projects: ['floweraura', 'ugaoo'],
    x: 79,
    y: 62,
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
    x: 70,
    y: 77,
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
    x: 87,
    y: 79,
  },

  // ── Tools & Others (bottom-center cluster) ────────────────────────────────
  {
    id: 'rabbitmq',
    name: 'RabbitMQ',
    category: 'Tools',
    level: 'Experienced',
    description:
      'Asynchronous message brokering to decouple background tasks and handle peak event spikes reliably.',
    related: ['nodejs', 'kafka', 'bullmq'],
    projects: [],
    x: 42,
    y: 73,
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
    x: 54,
    y: 83,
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
    x: 61,
    y: 69,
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
    y: 85,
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
    x: 48,
    y: 91,
  },
]

export const CATEGORY_CLUSTER_LABELS: {
  category: SkillCategory
  label: string
  x: number
  y: number
}[] = [
  { category: 'Frontend', label: 'Frontend', x: 18, y: 10 },
  { category: 'Backend', label: 'Backend', x: 50, y: 12 },
  { category: 'Database', label: 'Database', x: 80, y: 13 },
  { category: 'DevOps & Cloud', label: 'DevOps & Cloud', x: 81, y: 52 },
  { category: 'Tools', label: 'Tools & Queues', x: 50, y: 97 },
]
