import { profile } from './profile';

export interface PageMetadata {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

const notFoundMetadata: PageMetadata = {
  title: 'Page not found',
  description: `The page you were looking for isn’t in ${profile.name}’s portfolio.`,
  path: '/404',
  noIndex: true,
};

export const pageMetadata: Record<string, PageMetadata> = {
  '/': {
    title: 'Merouane Belmokhtar — Full-Stack Product Engineer',
    description:
      'Merouane Belmokhtar builds full-stack products and keeps them running. See Wenari, production work at IndieKidz, ClimateCraft and open pull requests to Yak.',
    path: '/',
  },
  '/work/wenari': {
    title: 'Wenari — a money tracker built solo',
    description:
      'How Merouane Belmokhtar built Wenari, a money tracker for the web and Google Play, with React Native, Expo, Node.js, Express and PostgreSQL.',
    path: '/work/wenari',
  },
  '/work/occibo': {
    title: 'Occibo — smaller book export archives',
    description:
      'Full-stack work at IndieKidz: smaller asset export archives, verified deletion jobs, account recovery and Grafana monitoring.',
    path: '/work/occibo',
  },
  '/work/climatecraft': {
    title: 'ClimateCraft — a Minecraft climate mod',
    description:
      'A Minecraft mod built solo for Project 2042, with a playable version in two weeks and 400+ organic downloads.',
    path: '/work/climatecraft',
  },
  '/open-source/yak': {
    title: 'Yak pull requests — Rust and SWC',
    description:
      'Two open Yak pull requests for default className handling and dynamic CSS selector diagnostics.',
    path: '/open-source/yak',
  },
  '/404': notFoundMetadata,
};

export function getPageMetadata(pathname: string): PageMetadata {
  return pageMetadata[pathname] ?? notFoundMetadata;
}
