import type { ProjectHighlight } from '../types';

export const wenariProject: ProjectHighlight = {
  id: 'wenari',
  name: 'Wenari',
  role: 'Founder & Solo Full-Stack Engineer',
  category: 'Flagship product',
  timeline: 'Sep 2026 — Present · Live on the web & Google Play',
  summary:
    'An AI-powered personal finance app taken from an empty repository to a public Google Play release — designed, engineered and shipped end-to-end to help people understand their money without spreadsheet friction.',
  metrics: [
    { value: '140+', label: 'currencies in a multi-account ledger' },
    { value: '7', label: 'languages, localised end to end' },
  ],
  points: [
    'React Native and Expo client written in TypeScript, backed by Node.js, Express and PostgreSQL.',
    'AI text and voice entry, receipt and bank-statement scanning, plus a financial assistant grounded in your ledger.',
    'AI output stays an editable suggestion — validated before saving, with usage quotas to keep costs under control.',
  ],
  stackLabel: 'React Native · Expo · TypeScript · Node.js · PostgreSQL · AI',
  statusLabel: 'Live on web & Google Play',
  image: {
    src: '/images/work-wenari-1200.webp',
    srcSet: '/images/work-wenari-640.webp 640w, /images/work-wenari-1200.webp 1200w',
    width: 1200,
    height: 896,
    alt: 'A smartphone resting on warm stone, showing the Wenari money tracker with a total balance, spending trend and linked accounts.',
  },
  caseStudy: { label: 'Read the Wenari case study', href: '/work/wenari' },
  externalLinks: [
    {
      label: 'Open the web app',
      href: 'https://wenari-mobile.vercel.app/',
      handle: 'wenari-mobile.vercel.app',
    },
    {
      label: 'Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.wenari.app',
      handle: 'Android release',
    },
  ],
  disclosure: {
    label: 'Inside the architecture & key decisions',
    title: 'Mobile client → API → ledger',
    body: 'Every AI-extracted entry — typed, spoken, scanned from a receipt or imported from a bank statement — is validated and staged as an editable suggestion before it reaches the ledger. Usage quotas keep AI costs sustainable, and Telegram alerts surface operational issues after release.',
    flow: ['Expo client', 'Express API + AI orchestration', 'PostgreSQL + Cloudflare R2'],
  },
};

export const occiboProject: ProjectHighlight = {
  id: 'occibo',
  name: 'Occibo / IndieKidz GmbH',
  role: 'Full-Stack Developer Intern',
  category: 'Production SaaS',
  timeline: 'Sep — Dec 2026 · Berlin · Remote',
  summary:
    'Contributed across frontend, backend and APIs for a live production SaaS for personalised children’s books — working alongside engineering, design and QA to ship features and harden the platform.',
  metrics: [
    { value: '~860 → ~150 MB', label: 'asset export ZIP' },
    { value: '83%', label: 'smaller downloads' },
  ],
  points: [
    'Cut asset export ZIPs from about 860 MB to 150 MB through image compression.',
    'Set up Grafana observability from scratch, replacing manual log checks.',
    'Made book deletion safer with background jobs that archive, verify and retry.',
    'Implemented Google OAuth, email confirmation, password recovery and CI/CD.',
  ],
  stackLabel: 'React · Node.js · PostgreSQL · Supabase · Cloudflare · Grafana · CI/CD',
  statusLabel: 'Production SaaS · Berlin',
  image: {
    src: '/images/work-occibo-1376.webp',
    srcSet:
      '/images/work-occibo-720.webp 720w, /images/work-occibo-1024.webp 1024w, /images/work-occibo-1376.webp 1376w',
    width: 1376,
    height: 768,
    alt: 'Illustrative concept of the Occibo children’s book editor on a tablet, showing an illustrated fox story spread beside a notebook and pencil.',
  },
  caseStudy: { label: 'Read the Occibo case study', href: '/work/occibo' },
  externalLinks: [],
  disclosure: {
    label: 'Inspect production impact & reliability work',
    title: 'Verification before deletion, observability from day one',
    body: 'Book deletion runs as a background job that archives files, verifies the archive and retries when a step fails before removing originals. Grafana, configured from scratch, replaced manual log reading as the first check on production health; new environments and CI/CD pipelines made releases repeatable.',
    flow: ['Delete request', 'Archive & verify files', 'Remove originals · retry on failure'],
  },
};

export const climateCraftProject: ProjectHighlight = {
  id: 'climatecraft',
  name: 'ClimateCraft',
  role: 'Sole developer · Project 2042',
  category: 'Climate & games',
  timeline: 'Mar 2026 — Present · Built for ReduceCO2Now',
  summary:
    'A Minecraft climate-simulation mod that turns a live CO₂ system into something you play through — desertification, wildfires, rising seas and hard choices. First playable in two weeks; 400+ organic downloads without paid marketing.',
  metrics: [
    { value: '2 weeks', label: 'from joining to first playable' },
    { value: '400+', label: 'organic downloads · no paid ads' },
  ],
  points: [
    'Dual CO₂ simulation: actions build potential CO₂, which feeds global CO₂ over time.',
    'World reacts through canopy mechanics, sea-level rise, desertification, fires and acid rain.',
    'Now writing specifications, improving architecture, automated tests and CI/CD releases for Bedrock and Java editions.',
  ],
  stackLabel: 'TypeScript · Minecraft Bedrock · Game Systems · CI/CD',
  statusLabel: 'CurseForge release · Project 2042',
  image: {
    src: '/images/work-climatecraft-1200.webp',
    srcSet:
      '/images/work-climatecraft-640.webp 640w, /images/work-climatecraft-960.webp 960w, /images/work-climatecraft-1200.webp 1200w',
    width: 1200,
    height: 896,
    alt: 'Isometric voxel landscape splitting from a dense green forest into dry, eroded desert terracotta terrain.',
  },
  caseStudy: { label: 'Read the ClimateCraft case study', href: '/work/climatecraft' },
  externalLinks: [
    {
      label: 'CurseForge',
      href: 'https://www.curseforge.com/minecraft-bedrock/addons/climatecraft',
      handle: 'Play the mod',
    },
  ],
};

export const aetherWatchProject: ProjectHighlight = {
  id: 'aetherwatch',
  name: 'AetherWatch',
  role: 'Full-stack IoT monitoring system',
  category: 'IoT & real-time systems',
  timeline: 'Selected project · React · Node.js · Socket.IO · PostgreSQL',
  summary:
    'A full-stack IoT monitoring system connecting a physical Arduino sensor and a stateful simulator to a real-time dashboard — JWT users, hashed device keys, Zod validation, Docker and alert lifecycle management.',
  metrics: [
    { value: '2', label: 'ingestion paths: Arduino + simulator' },
    { value: 'Live', label: 'telemetry over Socket.IO rooms' },
  ],
  points: [
    'Layered Express API with authentication, device-key security and runtime validation.',
    'PostgreSQL persistence for users, devices, readings and alerts, with Docker for local infrastructure.',
  ],
  stackLabel: 'React · Express · TypeScript · Socket.IO · PostgreSQL · Docker',
  statusLabel: 'Live demo & source available',
  image: {
    src: '/images/work-aetherwatch-1376.webp',
    srcSet: '/images/work-aetherwatch-720.webp 720w, /images/work-aetherwatch-1376.webp 1376w',
    width: 1376,
    height: 768,
    alt: 'A dark Arduino-style microcontroller board connected to fine schematic circuit lines on a warm paper background.',
  },
  caseStudy: { label: 'Explore the live demo', href: 'https://aetherwatch-drab.vercel.app' },
  externalLinks: [
    {
      label: 'Live demo',
      href: 'https://aetherwatch-drab.vercel.app',
      handle: 'AetherWatch dashboard',
    },
    {
      label: 'Source on GitHub',
      href: 'https://github.com/Merouanos/arduino-IoT',
      handle: 'arduino-IoT',
    },
  ],
};

export const freelanceWork = {
  kicker: 'Other work · Freelance delivery',
  title: 'US client marketing site — shipped in under 48 hours',
  description:
    'A from-scratch, hand-coded landing page for a US client, delivered in under 48 hours and scoring 100/100 across all four Lighthouse categories: Performance, Accessibility, Best Practices and SEO.',
  metrics: [
    { value: '100', label: 'Performance' },
    { value: '100', label: 'Accessibility' },
    { value: '100', label: 'Best Practices' },
    { value: '100', label: 'SEO' },
  ],
  links: [
    {
      label: 'View live site',
      href: 'https://landing-page-for-gary.vercel.app/',
      handle: 'Live site',
    },
    {
      label: 'Read the source',
      href: 'https://github.com/Merouanos/Landing-page',
      handle: 'GitHub',
    },
  ],
};
