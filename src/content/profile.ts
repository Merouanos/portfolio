import type { SocialLink } from '../types';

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
  heroEyebrow: 'Merouane Belmokhtar · Full-Stack Product Engineer',
  heroTitle: 'I build products and the systems behind them.',
  heroIntro:
    'From product shape and data model to deployment and post-launch fixes, I work across the stack and stay accountable for the details.',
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
    kicker: 'Wenari · Solo-built',
    text: 'Live web app + Google Play',
    href: '/work/wenari',
  },
  {
    kicker: 'IndieKidz · Product engineering',
    text: '~83% smaller asset exports',
    href: '/work/occibo',
  },
  {
    kicker: 'ClimateCraft · Project 2042',
    text: '400+ organic downloads',
    href: '/work/climatecraft',
  },
  {
    kicker: 'Yak · Rust + SWC',
    text: '2 open pull requests',
    href: '/open-source/yak',
  },
] as const;
