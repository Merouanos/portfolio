export interface PortfolioProofLink {
  label: string;
  href: string;
  external?: boolean;
  download?: string;
}

export interface PortfolioProject {
  id: 'wenari' | 'occibo' | 'climatecraft' | 'yak';
  title: string;
  /** Compact role, context and dates shown on the work index. */
  meta: string;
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
    meta: 'Founder & solo full-stack engineer · Sep 2026 — present',
    problem: 'Keeping track of money across accounts and currencies can get complicated fast.',
    work:
      'I built Wenari end to end with React Native, Expo, a Node.js and Express API, and PostgreSQL.',
    result: 'It is live on the web and Google Play, with 140+ currencies and seven languages.',
    bullets: [
      'One ledger covers accounts, transfers, debts and savings goals.',
      'AI-assisted entries stay editable and wait for review before saving.',
      'Android is live; the iOS build is in preparation.',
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
    meta: 'Full-Stack Developer Intern · IndieKidz GmbH, Berlin · Sep — Dec 2026',
    problem: 'Image-heavy book exports created large ZIPs that were slow to download.',
    work:
      'I compressed the exported images. Separately, I made deletion jobs archive and verify files before removing originals.',
    result: 'Export archives fell from about 860 MB to about 150 MB.',
    bullets: [
      'I built Grafana monitoring from scratch for production environments.',
      'I maintained CI/CD and improved account recovery.',
      'I worked with engineering, UI/UX and QA.',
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
        label: 'Internship certificate (PDF)',
        href: '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
        external: false,
      },
      {
        label: 'Recommendation letter (PDF)',
        href: '/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
        external: false,
      },
    ],
  },
  {
    id: 'climatecraft',
    title: 'A Minecraft mod about climate change',
    meta: 'Sole developer → Software & Systems Engineer · Project 2042 · Mar 2026 — present',
    problem: 'ClimateCraft makes the consequences of climate change visible through play.',
    work:
      'I shipped the first playable version as the sole developer in two weeks. I’m now a Software and Systems Engineer at Project 2042.',
    result: 'The CurseForge release has 400+ organic downloads, without paid marketing.',
    bullets: [
      'Player actions change potential CO₂, which feeds into the global level.',
      'The world responds through canopy mechanics, rising seas, fires and acid rain.',
      'Current work includes specifications, tests and CI/CD for Bedrock and Java.',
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
        href: 'https://github.com/ReduceCO2Now-com/ClimateCraft',
        external: true,
      },
      { label: 'ClimateCraft case study', href: '/work/climatecraft' },
    ],
  },
  {
    id: 'yak',
    title: 'Fixes I’ve sent to Yak',
    meta: 'Open-source contributor · Rust + SWC · Dec 2026',
    problem:
      'Yak could drop a component’s default className for a falsy CSS condition, or accept a dynamic selector.',
    work:
      'I opened two PRs: one keeps the default className, and the other reports dynamic selectors at build time.',
    result: 'PR #871 and #872 are open (checked 29 December 2026).',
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
      {
        label: 'Yak repository',
        href: 'https://github.com/galaxuslabs/yak',
        external: true,
      },
    ],
  },
];

export const wenariTraceSteps: WenariTraceStep[] = [
  {
    number: '01',
    title: 'Enter',
    summary: 'Add an expense by typing, scanning a receipt, or importing a bank statement.',
    image: {
      src: '/images/wenari-screen-03.webp',
      width: 640,
      height: 1138,
      alt: 'Wenari entry artwork showing three ways to log a spend: type, scan or tap.',
    },
  },
  {
    number: '02',
    title: 'API',
    summary: 'The API prepares an editable draft from the expense details.',
    image: {
      src: '/images/wenari-screen-08.webp',
      width: 640,
      height: 1138,
      alt: 'Wenari exchange-rates artwork showing a USD to DZD conversion and a list of supported currencies.',
    },
  },
  {
    number: '03',
    title: 'Review',
    summary: 'Check or edit the draft before confirming it.',
    image: {
      src: '/images/wenari-screen-01.webp',
      width: 640,
      height: 1138,
      alt: 'Wenari home artwork showing total balance, safe-to-spend and the AI entry field.',
    },
  },
  {
    number: '04',
    title: 'Save',
    summary: 'The confirmed expense joins your multi-account ledger.',
    image: {
      src: '/images/wenari-screen-02.webp',
      width: 640,
      height: 1138,
      alt: 'Wenari spending-by-category artwork showing this month’s recorded expenses split across rent, dining, groceries and coffee.',
    },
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
