import type { CaseLink, Co2Effect, FlowStep } from '../types';

export const climateCraftHero = {
  eyebrow: 'Case study · Climate & games',
  title: 'ClimateCraft',
  lede: 'A Minecraft survival mod that makes the cost of CO₂ something you play through — first playable in two weeks, and 400+ organic downloads without a marketing budget.',
  meta: [
    { label: 'Role', value: 'Sole developer → Software & Systems Engineer' },
    { label: 'Organisation', value: 'Project 2042 · Germany (Remote) · Built for ReduceCO2Now' },
    { label: 'Timeline', value: 'March 2026 — Present' },
    { label: 'Status', value: 'Public release on CurseForge · Bedrock & Java editions' },
  ],
  metrics: [
    { value: '2 weeks', label: 'from joining to first playable version' },
    { value: '400+', label: 'organic downloads with no paid marketing' },
    { value: '2', label: 'CO₂ pools: potential & global' },
    { value: '0', label: 'ad spend' },
  ],
  links: [
    {
      label: 'Play on CurseForge',
      href: 'https://www.curseforge.com/minecraft-bedrock/addons/climatecraft',
      external: true,
    },
    {
      label: 'Source on GitHub',
      href: 'https://github.com/ReduceCO2Now-com/ClimateCraft-Bedrock-Edition',
      external: true,
    },
  ] satisfies CaseLink[],
  image: {
    src: '/images/work-climatecraft-1200.webp',
    srcSet:
      '/images/work-climatecraft-640.webp 640w, /images/work-climatecraft-960.webp 960w, /images/work-climatecraft-1200.webp 1200w',
    width: 1200,
    height: 896,
    alt: 'Isometric voxel landscape shifting from dense green forest to dry desert terracotta terrain.',
    caption: 'Illustrative visual: the forest-to-desert transition at the heart of ClimateCraft.',
  },
};

export const climateCraftBrief = {
  eyebrow: '01 · The brief',
  title: 'A climate system you have to live with.',
  paragraphs: [
    'ClimateCraft — CO₂ Reduce: Bedrock Edition — is a survival and environmental simulation mod built for ReduceCO2Now. Instead of presenting climate data as text to read, it makes the atmosphere respond to what players do: mining, building and burning resources add up, and over time the world reacts.',
    'I joined as the sole developer and delivered the first playable version within two weeks. Working closely with founder Dr.-Ing. Thomas M. Buro, I helped refine the detailed game specification and translated it into mechanics — including contributing the design and implementation of The Hunter, a persistent entity that grows more aggressive as CO₂ rises. The mod went on to attract 400+ organic downloads with no paid marketing — the clearest signal that the idea resonated with players on its own.',
  ],
  quote: {
    text: 'If players can feel the impact of their actions in-game, they’re more likely to think about similar patterns outside the game. That’s the core of the project.',
    source: 'Design note from the ClimateCraft repository',
  },
};

export const co2Loop: FlowStep[] = [
  {
    index: '01',
    label: 'Player actions',
    detail: 'Planting trees creates carbon absorption; industrial actions add CO₂ over time.',
  },
  {
    index: '02',
    label: 'Potential CO₂',
    detail: 'Changes do not apply instantly. Potential CO₂ builds up first.',
  },
  {
    index: '03',
    label: 'Global CO₂ (ppm)',
    detail: 'Over roughly 20 minutes, potential CO₂ feeds into the global level that shapes the world.',
  },
  {
    index: '04',
    label: 'World & player effects',
    detail: 'Temperature, weather, hazards, terrain and The Hunter respond to the global level.',
  },
];

export const co2Effects: Co2Effect[] = [
  {
    id: 'canopy',
    title: 'Canopy mechanic',
    detail: 'At high CO₂, the air becomes unsafe. Staying near leaf blocks keeps you alive, making forests matter for survival.',
  },
  {
    id: 'sea-level',
    title: 'Sea-level rise',
    detail: 'Water slowly spreads into lower areas as the atmosphere changes.',
  },
  {
    id: 'desertification',
    title: 'Desertification & fires',
    detail: 'Grass can turn to sand, and wood can catch fire under extreme conditions.',
  },
  {
    id: 'acid-rain',
    title: 'Acid rain',
    detail: 'Damages exposed players and slowly affects the terrain.',
  },
  {
    id: 'hunter',
    title: 'The Hunter',
    detail: 'A persistent entity I helped design and implement with founder Dr.-Ing. Thomas M. Buro: it stays distant at low CO₂ and grows more aggressive as levels rise. Defeating it rewards journal entries hinting at a world that did not fix things in time.',
  },
  {
    id: 'endings',
    title: 'Scenarios & multiple endings',
    detail: 'Start in the Ice Age, Modern Day or Future. How you play — and your overall impact — determines how things end.',
  },
];

export const climateCraftSystems = {
  eyebrow: '04 · Beyond the prototype',
  title: 'From a two-week build to a maintained release.',
  paragraphs: [
    'After the first playable version, the role grew from making the mod to engineering around it: writing ClimateCraft’s requirements and specifications, improving its architecture, developing automated tests, and automating CI/CD releases to CurseForge for both the Bedrock and Java editions.',
  ],
  points: [
    'The Bedrock add-on is organised into focused modules — CO₂ system, The Hunter, world effects, player effects, event handlers and configuration — so mechanics can change without untangling everything at once.',
    'Requirements and specifications now describe how systems behave, not just what should be built.',
    'Automated tests and release automation protect the loop between an idea, a change and a public release.',
  ],
};

export const climateCraftStack = [
  'TypeScript',
  'Minecraft Bedrock',
  'Game systems',
  'CO₂ simulation',
  'Automated tests',
  'CI/CD release automation',
  'CurseForge releases',
];
