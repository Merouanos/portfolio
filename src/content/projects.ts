import type { ProjectHighlight } from '../types';

export const wenariProject: ProjectHighlight = {
  id: 'wenari',
  name: 'Wenari',
  role: 'Founder & Solo Full-Stack Engineer',
  category: 'Flagship product',
  timeline: 'Sep 2026 — Present · Live on the web & Google Play',
  summary:
    'A personal finance app I founded and built solo, from a blank repository to a live web app and public Google Play release. Designed around real accounts, 140+ currencies and AI-assisted entry that stays reviewable.',
  metrics: [
    { value: '140+', label: 'currencies in a multi-account ledger' },
    { value: '7', label: 'languages, localised end to end' },
  ],
  points: [
    'React Native and Expo client in TypeScript, backed by a Node.js and Express API with PostgreSQL.',
    'Text, voice, receipt and bank-statement workflows draft entries for review before saving.',
    'Seven languages, 140+ currencies, a 14-day closed test with 12 testers, and operational alerts.',
  ],
  stackLabel: 'React Native · Expo · TypeScript · Node.js · PostgreSQL · AI',
  statusLabel: 'Live on web & Google Play',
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
  category: 'Production engineering',
  timeline: 'Sep — Dec 2026 · Berlin · Remote',
  summary:
    'Full-stack internship work on IndieKidz’s personalised children’s-book platform, spanning frontend, backend and APIs alongside engineering, design and QA.',
  metrics: [
    { value: '~860 → ~150 MB', label: 'asset export ZIP' },
    { value: '83%', label: 'smaller downloads' },
  ],
  points: [
    'Shrank asset-export ZIPs from about 860 MB to 150 MB with image compression.',
    'Introduced Grafana observability, replacing manual log checks.',
    'Made book deletion a verified, retryable background job.',
    'Implemented Google OAuth and email account flows; maintained CI/CD.',
  ],
  stackLabel: 'React · Node.js · PostgreSQL · Supabase · Cloudflare · Grafana · CI/CD',
  statusLabel: 'Internship · Berlin · Remote',
  image: {
    src: '/images/occibo-story-example-1200.webp',
    srcSet: '/images/occibo-story-example-720.webp 720w, /images/occibo-story-example-1200.webp 1200w',
    width: 1200,
    height: 800,
    alt: 'An illustrated fox story spread from an official Occibo public story example.',
  },
  imageNote: 'Official Occibo story artwork — product context, not a screenshot of my implementation.',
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
    src: '/images/climatecraft-gameplay-1024.webp',
    srcSet: '/images/climatecraft-gameplay-640.webp 640w, /images/climatecraft-gameplay-1024.webp 1024w',
    width: 1024,
    height: 515,
    alt: 'ClimateCraft gameplay under a block-built forest canopy, with the CO₂ meter visible in the HUD.',
  },
  imageNote: 'In-game capture from the ClimateCraft CurseForge gallery.',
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
  systemFlow: ['Arduino sensor + simulator', 'Express API', 'PostgreSQL + Socket.IO', 'React dashboard'],
  caseStudy: { label: 'Open live demo', href: 'https://aetherwatch-drab.vercel.app' },
  externalLinks: [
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
