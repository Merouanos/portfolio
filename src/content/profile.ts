import type { Hotspot, Interest, SocialLink } from '../types';

export const profile = {
  name: 'Merouane Belmokhtar',
  firstName: 'Merouane',
  role: 'Full-Stack Product Engineer',
  email: 'jessemerouane@gmail.com',
  phone: '+213 562 745 735',
  phoneHref: 'tel:+213562745735',
  siteUrl: 'https://merouanos.com',
  wenariWeb: 'https://wenari-mobile.vercel.app/',
  wenariPlay: 'https://play.google.com/store/apps/details?id=com.wenari.app',
  location: {
    city: 'Blida',
    country: 'Algeria',
    label: 'Blida, Algeria',
    timeZone: 'Africa/Algiers',
    utcOffset: 'UTC+1',
    coords: '36.47° N, 2.83° E',
  },
  availability: 'Open to remote roles & B2B contracts',
  workingHours: 'CET working hours',
  heroEyebrow: 'Full-Stack Product Engineer',
  heroTitle: 'Curious by nature. Driven to build things that matter.',
  heroTitleLines: ['Curious by nature.', 'Driven to build', 'things that matter.'],
  heroIntro:
    'I take ideas from first principles to production — building thoughtful products, solving difficult problems, and improving the systems around them.',
  heroLocationLine: 'Blida, Algeria · CET (UTC+1) working hours',
  quote:
    'I don’t just want to know how something works. I want to understand why it exists, whether it should exist, and how it could be better.',
  contactHeadline: 'Have a meaningful problem to solve? Let’s build something worthwhile.',
  contactBody:
    'Open to full-stack product engineering roles, B2B contracts and thoughtful collaborations — with distributed teams across Germany, Switzerland, Austria and the rest of Europe. Based in Blida, Algeria (UTC+1), sharing the working day with CET.',
  footerTagline: 'Built with React, TypeScript and Motion. Designed and engineered with care.',
  cvHref: '/documents/Merouane-Belmokhtar-CV.pdf',
} as const;

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Merouanos',
    handle: '@Merouanos',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
    handle: 'in/merouane-belmokhtar',
  },
  {
    label: 'Upwork',
    href: 'https://www.upwork.com/freelancers/~0104a785fd2787fce5',
    handle: 'Freelance profile',
  },
];

export const highlights = [
  {
    kicker: 'Wenari · Web & Android',
    text: '0 → 1 solo product release',
    href: '/work/wenari',
  },
  {
    kicker: 'Occibo · Production SaaS',
    text: '~83% asset ZIP reduction',
    href: '/work/occibo',
  },
  {
    kicker: 'IndieKidz GmbH',
    text: 'Recommended by the MD',
    href: '/#recognition',
  },
] as const;

export const interests: [Interest, ...Interest[]] = [
  {
    id: 'product',
    label: 'Product building',
    note: 'Taking Wenari from an empty repository to a public Google Play release — owning the data model, AI workflows, UX and the small details that make it feel finished.',
  },
  {
    id: 'rigor',
    label: 'Engineering rigor',
    note: 'Cutting Occibo’s asset export ZIP from about 860 MB to 150 MB, standing up Grafana from scratch, and making file deletion verify before it deletes.',
  },
  {
    id: 'open-source',
    label: 'Open source',
    note: 'Reading Rust and SWC inside Yak, a zero-runtime CSS-in-JS compiler, to fix how it handles default class names and dynamic selectors.',
  },
  {
    id: 'systems',
    label: 'Systems & learning',
    note: 'I started with C to see beneath the abstractions. These days I’m going deeper into Rust, compilers and the systems around what I ship — and learning German.',
  },
  {
    id: 'impact',
    label: 'Meaningful impact',
    note: '40+ hours mentoring Ukrainian students with ENGin, and building ClimateCraft so the cost of CO₂ is something players feel rather than read.',
  },
];

export const hotspots: [Hotspot, ...Hotspot[]] = [
  {
    id: 'product',
    index: '01',
    label: 'Product & UX',
    note: 'Start with the decision someone is trying to make, not the feature list. Wenari began with a simple question: where does my money actually go?',
    x: 63.5,
    y: 26,
  },
  {
    id: 'data',
    index: '02',
    label: 'Data & API',
    note: 'Model the domain before the interface. Multi-account ledgers, 140+ currencies and partial debts need rules that hold everywhere.',
    x: 55,
    y: 39.5,
  },
  {
    id: 'reliability',
    index: '03',
    label: 'Reliability',
    note: 'Design the failure path first: verify before deleting, retry safely, and treat AI output as a suggestion that is reviewed before it is saved.',
    x: 33.5,
    y: 62,
  },
  {
    id: 'release',
    index: '04',
    label: 'Release & operations',
    note: 'Shipping is part of the work — closed testing, monitoring, operational alerts, and owning what happens after deployment.',
    x: 68.5,
    y: 64.5,
  },
];
