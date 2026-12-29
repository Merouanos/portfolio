export interface PortfolioProofLink {
  label: string;
  href: string;
  external?: boolean;
  download?: string;
}

export interface PortfolioProject {
  id: 'wenari' | 'occibo' | 'climatecraft' | 'yak';
  title: string;
  problem: string;
  work: string;
  result: string;
  bullets: string[];
  image: {
    src: string;
    srcSet?: string;
    width: number;
    height: number;
    alt: string;
    caption?: string;
  };
  links: PortfolioProofLink[];
}

export interface WenariTraceStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

export const heroCopy = {
  title: 'I build full-stack products and keep them running.',
  support:
    'I made Wenari, a money tracker you can use on the web and Google Play. I also shipped production features for a children’s book platform in Berlin.',
  status: 'Based in Blida, Algeria (UTC+1). Open to remote roles and B2B contracts.',
} as const;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'wenari',
    title: 'Wenari, a money tracker I built on my own',
    problem:
      'People tracking money across accounts and currencies need more than a single-bank view.',
    work:
      'I built the React Native and Expo app, the Node.js and Express API, and the PostgreSQL data layer.',
    result: 'Live on the web and Google Play · 140+ currencies · 7 languages',
    bullets: [
      'One ledger covers accounts, transfers, debts and savings goals.',
      'AI-assisted entries stay editable and wait for review before saving.',
      'Twelve testers used a 14-day Google Play closed test.',
    ],
    image: {
      src: '/images/wenari-wide-1280.webp',
      srcSet:
        '/images/wenari-wide-800.webp 800w, /images/wenari-wide-1024.webp 1024w, /images/wenari-wide-1280.webp 1280w',
      width: 1280,
      height: 720,
      alt: 'Wenari store artwork showing the money tracker on two phone screens.',
      caption: 'Product artwork from the public Wenari listing.',
    },
    links: [
      { label: 'Open the web app', href: 'https://wenari-mobile.vercel.app/', external: true },
      {
        label: 'View on Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.wenari.app',
        external: true,
      },
      { label: 'Wenari case study', href: '/work/wenari' },
    ],
  },
  {
    id: 'occibo',
    title: 'Making book exports much smaller',
    problem: 'Large image assets made book export archives heavy to download.',
    work:
      'I compressed exported images and made deletion jobs archive and verify files before removing originals.',
    result: 'Asset ZIPs went from about 860 MB to about 150 MB.',
    bullets: [
      'Deletion jobs verify the archive and retry failed steps before removal.',
      'Google sign-in and email recovery cover the account flow.',
      'Grafana monitoring replaced manual log checks.',
    ],
    image: {
      src: '/images/occibo-story-example-1200.webp',
      srcSet: '/images/occibo-story-example-720.webp 720w, /images/occibo-story-example-1200.webp 1200w',
      width: 1200,
      height: 800,
      alt: 'An illustrated fox story spread from an official Occibo public example.',
      caption: 'Official Occibo story artwork, shown as product context rather than my implementation.',
    },
    links: [
      { label: 'Occibo case study', href: '/work/occibo' },
      {
        label: 'Internship certificate',
        href: '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
        external: false,
      },
    ],
  },
  {
    id: 'climatecraft',
    title: 'A Minecraft mod about climate change',
    problem: 'The brief was to make climate change consequences visible during play.',
    work:
      'I built ClimateCraft as the sole developer for Project 2042 and delivered a first playable version in two weeks.',
    result: '400+ organic downloads, with no paid marketing.',
    bullets: [
      'Player actions change potential CO₂, which feeds into the global level.',
      'The world responds through canopy mechanics, rising seas, fires and acid rain.',
      'The release work now includes tests and CI/CD for Bedrock and Java.',
    ],
    image: {
      src: '/images/climatecraft-gameplay-1024.webp',
      srcSet:
        '/images/climatecraft-gameplay-640.webp 640w, /images/climatecraft-gameplay-1024.webp 1024w',
      width: 1024,
      height: 515,
      alt: 'ClimateCraft gameplay in a block-built forest, with the CO₂ meter visible in the HUD.',
      caption: 'Gameplay capture from the ClimateCraft CurseForge gallery.',
    },
    links: [
      {
        label: 'Open ClimateCraft on CurseForge',
        href: 'https://www.curseforge.com/minecraft-bedrock/addons/climatecraft',
        external: true,
      },
      {
        label: 'ClimateCraft source',
        href: 'https://github.com/ReduceCO2Now-com/ClimateCraft-Bedrock-Edition',
        external: true,
      },
      { label: 'ClimateCraft case study', href: '/work/climatecraft' },
    ],
  },
  {
    id: 'yak',
    title: 'Fixes I’ve sent to Yak',
    problem:
      'Yak could drop a component’s default className for a falsy CSS condition or accept a dynamic CSS selector.',
    work:
      'I opened two PRs: one keeps the default className, and the other reports dynamic selectors at build time.',
    result: 'Both pull requests are open as of 29 December 2026.',
    bullets: [
      'PR #871 addresses the falsy CSS condition and issue #834.',
      'PR #872 adds a clear diagnostic for dynamic selectors and issue #849.',
      'The changes include compiler fixtures, parser tests and changesets.',
    ],
    image: {
      src: '/images/yak-pr-871-code.svg',
      width: 980,
      height: 310,
      alt: 'Real Rust code from Yak pull request 871 showing an undefined fallback for a falsy CSS condition.',
      caption: 'A short excerpt from the current PR #871 diff.',
    },
    links: [
      {
        label: 'PR #871 · Open',
        href: 'https://github.com/galaxuslabs/yak/pull/871',
        external: true,
      },
      {
        label: 'PR #872 · Open',
        href: 'https://github.com/galaxuslabs/yak/pull/872',
        external: true,
      },
    ],
  },
];

export const wenariTraceSteps: WenariTraceStep[] = [
  {
    number: '01',
    title: 'Start with an expense',
    summary: 'Type it, scan a receipt, or start from a bank statement.',
    detail:
      'The public product artwork shows the entry surface and its text, scan and tap paths.',
    image: {
      src: '/images/wenari-screen-03.webp',
      width: 640,
      height: 1138,
      alt: 'Wenari product artwork showing the log-a-spend screen and text, scan and tap entry options.',
    },
  },
  {
    number: '02',
    title: 'Send the draft through the API',
    summary: 'The documented Node.js and Express API handles the entry workflow.',
    detail:
      'The portfolio repository documents API validation and AI orchestration. The app source is not in this workspace, so this step is an architecture summary, not a code excerpt.',
  },
  {
    number: '03',
    title: 'Review before saving',
    summary: 'The extracted entry stays editable until the user confirms it.',
    detail:
      'This is the documented product rule: AI output is a suggestion, and only a confirmed entry becomes a ledger transaction.',
    image: {
      src: '/images/wenari-screen-01.webp',
      width: 640,
      height: 1138,
      alt: 'Wenari home screen artwork with a reminder to review unfinished transactions.',
    },
  },
  {
    number: '04',
    title: 'Store the confirmed transaction',
    summary: 'The ledger uses PostgreSQL; related files use Cloudflare R2.',
    detail:
      'The portfolio describes a PostgreSQL ledger and Cloudflare R2 object storage. This is the documented architecture, not a source-level trace.',
  },
];

export function getPortfolioProject(
  id: PortfolioProject['id'],
): PortfolioProject {
  const project = portfolioProjects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing portfolio project: ${id}`);
  return project;
}

export const alsoBuilt = [
  {
    title: 'AetherWatch',
    description: 'An IoT monitor connecting an Arduino sensor and simulator to a live dashboard.',
    links: [
      { label: 'Live demo', href: 'https://aetherwatch-drab.vercel.app', external: true },
      { label: 'Source', href: 'https://github.com/Merouanos/arduino-IoT', external: true },
    ],
  },
  {
    title: 'US client landing page',
    description: 'Built from scratch and delivered in under 48 hours.',
    links: [
      {
        label: 'Live site',
        href: 'https://landing-page-for-gary.vercel.app/',
        external: true,
      },
      { label: 'Source', href: 'https://github.com/Merouanos/Landing-page', external: true },
    ],
  },
] as const;
