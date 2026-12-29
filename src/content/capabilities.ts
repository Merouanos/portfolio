import type { CapabilityGroup } from '../types';

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'SQL', 'Python', 'HTML', 'CSS'],
  },
  {
    id: 'frontend',
    label: 'Frontend & mobile',
    items: ['React', 'React Native', 'Expo', 'Expo Router', 'TanStack Query', 'Zustand', 'i18next', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend & data',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'OpenAPI',
      'OAuth 2.0',
      'JWT',
      'Socket.IO',
      'BullMQ',
      'PostgreSQL',
      'Supabase',
      'MySQL',
      'SQLite',
      'Redis',
    ],
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure & quality',
    items: [
      'Vercel',
      'Railway',
      'Render',
      'Cloudflare Workers & R2',
      'Docker',
      'Linux',
      'CI/CD',
      'GitHub Actions',
      'Grafana',
      'Jest',
      'ESLint',
      'Git',
    ],
  },
  {
    id: 'ai',
    label: 'AI',
    items: ['OpenAI API', 'Gemini API', 'Gemma 4', 'Cloudflare Workers AI'],
  },
  {
    id: 'exploring',
    label: 'Currently exploring',
    items: ['Rust', 'SWC', 'Compiler internals'],
    highlight: true,
  },
];

export const capabilitiesIntro =
  'Grouped by layer rather than arbitrary percentages — chosen for fit, reliability and the problem at hand.';

/** Short stack line for recruiter-facing summaries; every item also exists in the groups above. */
export const coreStack = [
  'TypeScript',
  'React',
  'React Native',
  'Node.js',
  'PostgreSQL',
  'Docker',
  'CI/CD',
] as const;
