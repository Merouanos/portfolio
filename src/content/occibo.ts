import type { CaseLink, FlowStep } from '../types';

export const occiboHero = {
  eyebrow: 'Case study · Production SaaS',
  title: 'Occibo Studio',
  lede: 'Production engineering on an AI-powered SaaS for personalised children’s books — cutting asset exports by about 83%, establishing observability and making destructive workflows safer.',
  meta: [
    { label: 'Role', value: 'Full-Stack Developer Intern' },
    { label: 'Company', value: 'IndieKidz GmbH · Berlin (Remote)' },
    { label: 'Timeline', value: '11 Sep — 10 Dec 2026 · Part-time, up to 20 h/week' },
    { label: 'Scope', value: 'Frontend · Backend · APIs · Auth · Observability · CI/CD' },
  ],
  metrics: [
    { value: '~83%', label: 'smaller asset export archives' },
    { value: '~860 → ~150 MB', label: 'asset ZIP size after image compression' },
    { value: '0 → 1', label: 'Grafana monitoring built from scratch' },
    { value: '2', label: 'signed records: certificate & recommendation' },
  ],
  links: [
    { label: 'See the signed records', href: '/#recognition', external: false },
  ] satisfies CaseLink[],
  image: {
    src: '/images/work-occibo-1376.webp',
    srcSet:
      '/images/work-occibo-720.webp 720w, /images/work-occibo-1024.webp 1024w, /images/work-occibo-1376.webp 1376w',
    width: 1376,
    height: 768,
    alt: 'Illustrative concept of the Occibo children’s book editor on a tablet, showing a fox illustration across a story spread.',
    caption:
      'Illustrative concept of the Occibo editor — not a screenshot of the production application.',
  },
};

export const occiboContext = {
  eyebrow: '01 · Context',
  title: 'A live product with real users and real failure modes.',
  paragraphs: [
    'Occibo is IndieKidz’s AI-powered SaaS platform for creating personalised children’s books. I joined the Berlin-based team as a part-time Full-Stack Developer Intern, working remotely for up to 20 hours a week from September to December 2026.',
    'The work spanned frontend and backend features, API implementation, production configuration and deployment automation. Just as importantly, it included the unglamorous parts of a live product: monitoring, safer background jobs, authentication flows and defects that only appear in production.',
  ],
};

export const occiboWork = [
  {
    index: '01',
    title: 'Asset exports: ~860 MB → ~150 MB',
    body: 'Reduced exported asset ZIP archives by about 83% through image compression. A pipeline that produced around 860 MB archives now delivers roughly 150 MB — a meaningfully lighter download for the people creating and sharing books.',
    tag: 'Performance · Image pipeline',
  },
  {
    index: '02',
    title: 'Grafana monitoring from scratch',
    body: 'Set up Grafana from the ground up for application monitoring, metrics and observability, replacing manual log checks with a shared view of how the platform was behaving.',
    tag: 'Observability',
  },
  {
    index: '03',
    title: 'Safer book deletion & archiving',
    body: 'Made deletion safe with background jobs that archive and verify files before removal, and retry when a step fails — so a destructive action can recover instead of leaving data half-deleted.',
    tag: 'Reliability · Background jobs',
  },
  {
    index: '04',
    title: 'Authentication in production',
    body: 'Implemented Google OAuth, email confirmation, password recovery and a custom auth domain using Supabase and Cloudflare — the full account lifecycle, not just a sign-in button.',
    tag: 'Auth · Supabase · Cloudflare',
  },
  {
    index: '05',
    title: 'Environments & delivery',
    body: 'Configured new production environments and maintained CI/CD build and deployment pipelines, with deployment work across Railway and Cloudflare.',
    tag: 'CI/CD · Production config',
  },
  {
    index: '06',
    title: 'Collaboration across disciplines',
    body: 'Diagnosed and resolved software defects alongside development, UI/UX and QA — keeping the product, not only the ticket, in view. The certificate records a “genuine passion for software development”; the recommendation letter notes an interest in understanding the product beyond assigned tasks.',
    tag: 'Teamwork · Product thinking',
  },
];

export const assetCompressionFlow: FlowStep[] = [
  {
    index: '01',
    label: 'Export requested',
    detail: 'A book export produces an archive of generated assets.',
  },
  {
    index: '02',
    label: 'Images compressed',
    detail: 'Compression shrinks visual assets before packaging.',
  },
  {
    index: '03',
    label: 'ZIP delivered',
    detail: 'About 860 MB becomes about 150 MB — roughly 83% smaller.',
  },
];

export const safeDeletionFlow: FlowStep[] = [
  {
    index: '01',
    label: 'Delete requested',
    detail: 'The destructive action is queued as a background job instead of removing files immediately.',
  },
  {
    index: '02',
    label: 'Archive & verify',
    detail: 'Files are archived first, and the archive is verified before originals are touched.',
  },
  {
    index: '03',
    label: 'Remove or retry',
    detail: 'Originals are removed only after verification; a failed step retries instead of failing silently.',
  },
];

export const occiboOutcome = {
  eyebrow: '04 · The record',
  title: 'Signed, dated and verifiable.',
  body: 'IndieKidz GmbH issued an official internship certificate on 11 December 2026 and a letter of recommendation from founder and Managing Director Rohit Turambekar on 19 December 2026. Both originals are available in full.',
  documents: [
    {
      label: 'Internship certificate',
      href: '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
      meta: 'PDF · 2 pages · English & German',
    },
    {
      label: 'Recommendation letter',
      href: '/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
      meta: 'PDF · 1 page',
    },
  ],
};
