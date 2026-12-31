import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_NAME, SITE_URL } from '../lib/constants';
import { MARKDOWN_MIRROR_PATHS } from './agentPaths';
import { coreStack } from './capabilities';
import { aboutBio, recruiterFaq } from './faq';
import { getPortfolioProject, type PortfolioProject } from './portfolio';
import { profile, socials } from './profile';

export type SeoType = 'website' | 'article' | 'profile';

export interface PageImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface PageMetadata {
  /** Full document title, including the site name where appropriate. */
  title: string;
  description: string;
  path: string;
  type: SeoType;
  image: PageImage;
  /** Root-relative Markdown mirror of this route, when one is published. */
  markdownPath?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
}

/** Routes that exist as real, indexable pages and are prerendered at build time. */
export const PRERENDER_ROUTES = [
  '/',
  '/work/wenari',
  '/work/occibo',
  '/work/climatecraft',
  '/open-source/yak',
] as const;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const OG_SIZE = { width: 1200, height: 630 } as const;

const defaultImage: PageImage = {
  src: DEFAULT_OG_IMAGE,
  width: OG_SIZE.width,
  height: OG_SIZE.height,
  alt: DEFAULT_OG_IMAGE_ALT,
};

function routeOgImage(path: string, alt: string): PageImage {
  return {
    src: `${SITE_URL}${path}`,
    width: OG_SIZE.width,
    height: OG_SIZE.height,
    alt,
  };
}

const personNode: Record<string, unknown> = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  url: `${SITE_URL}/`,
  jobTitle: profile.role,
  description:
    'Full-stack product engineer who built Wenari, a money tracker for the web and Google Play.',
  email: profile.email,
  telephone: profile.phoneHref.replace(/^tel:/, ''),
  image: DEFAULT_OG_IMAGE,
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.location.city,
    addressCountry: 'DZ',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Project 2042',
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: profile.role,
    occupationLocation: {
      '@type': 'City',
      name: profile.location.label,
    },
    skills: [...coreStack],
  },
  seeks: {
    '@type': 'Demand',
    name: profile.availability,
  },
  knowsLanguage: [
    { '@type': 'Language', name: 'Arabic', alternateName: 'ar' },
    { '@type': 'Language', name: 'English', alternateName: 'en' },
    { '@type': 'Language', name: 'French', alternateName: 'fr' },
    { '@type': 'Language', name: 'German', alternateName: 'de' },
  ],
  sameAs: socials.map((social) => social.href),
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'ENPEI, Algeria' },
    { '@type': 'CollegeOrUniversity', name: 'Military Polytechnic School (EMP)' },
  ],
  knowsAbout: [
    'TypeScript',
    'React',
    'React Native',
    'Expo',
    'Node.js',
    'Express',
    'PostgreSQL',
    'Supabase',
    'Cloudflare',
    'Product engineering',
    'Rust',
    'SWC',
  ],
  disambiguatingDescription: aboutBio,
};

const websiteNode: Record<string, unknown> = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: `${SITE_NAME} — Portfolio`,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

function schemaGraph(...nodes: Record<string, unknown>[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}

interface ArticleOptions {
  path: string;
  projectId: PortfolioProject['id'];
  description: string;
  articleType?: 'Article' | 'TechArticle';
  about?: Record<string, unknown>;
}

/** First commit day of the case-study pages and the latest content review. */
export const ARTICLE_PUBLISHED = '2026-12-29';
export const ARTICLE_MODIFIED = '2026-12-31';

function articleNode({
  path,
  projectId,
  description,
  articleType = 'Article',
  about,
}: ArticleOptions): Record<string, unknown> {
  const project = getPortfolioProject(projectId);
  const canonical = `${SITE_URL}${path}`;
  return {
    '@type': articleType,
    '@id': `${canonical}#article`,
    headline: project.title,
    description,
    url: canonical,
    mainEntityOfPage: canonical,
    datePublished: ARTICLE_PUBLISHED,
    dateModified: ARTICLE_MODIFIED,
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/og/${projectId}.png`,
      width: OG_SIZE.width,
      height: OG_SIZE.height,
    },
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    ...(about ? { about } : {}),
  };
}

function breadcrumbNode(path: string, name: string): Record<string, unknown> {
  const canonical = `${SITE_URL}${path}`;
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: canonical },
    ],
  };
}

const homeDescription =
  'Merouane Belmokhtar builds full-stack products and keeps them running. See Wenari, production work at IndieKidz, ClimateCraft and open pull requests to Yak.';

const faqNode: Record<string, unknown> = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: recruiterFaq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const homeMetadata: PageMetadata = {
  title: 'Merouane Belmokhtar — Full-Stack Product Engineer',
  description: homeDescription,
  path: '/',
  type: 'profile',
  image: defaultImage,
  markdownPath: MARKDOWN_MIRROR_PATHS['/'],
  jsonLd: schemaGraph(
    personNode,
    websiteNode,
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Merouane Belmokhtar — Full-Stack Product Engineer',
      description: homeDescription,
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      mainEntity: { '@id': PERSON_ID },
    },
    faqNode,
  ),
};

const wenariDescription =
  'How Merouane Belmokhtar built Wenari, a money tracker for the web and Google Play, with React Native, Expo, Node.js, Express and PostgreSQL.';

const wenariSoftwareNode: Record<string, unknown> = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/work/wenari#software`,
  name: 'Wenari',
  description:
    'A personal finance app built solo with React Native, Expo, Node.js, Express and PostgreSQL. Live on the web and Google Play, with 140+ currencies, AI-assisted entry and seven languages.',
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web, Android',
  url: profile.wenariWeb,
  sameAs: [profile.wenariPlay],
  image: `${SITE_URL}/og/wenari.png`,
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
  featureList: [
    'Multi-account ledger with 140+ currencies',
    'AI-assisted expense entry reviewed before saving',
    'Savings goals, spending limits and recurring expenses',
    'Seven languages',
  ],
  inLanguage: 'en',
};

const wenariMetadata: PageMetadata = {
  title: 'Wenari — a money tracker built solo — Merouane Belmokhtar',
  description: wenariDescription,
  path: '/work/wenari',
  type: 'article',
  markdownPath: MARKDOWN_MIRROR_PATHS['/work/wenari'],
  image: routeOgImage(
    '/og/wenari.png',
    'Wenari case study by Merouane Belmokhtar — a money tracker built solo for web and Google Play.',
  ),
  jsonLd: schemaGraph(
    personNode,
    websiteNode,
    wenariSoftwareNode,
    articleNode({
      path: '/work/wenari',
      projectId: 'wenari',
      description: wenariDescription,
      about: { '@id': `${SITE_URL}/work/wenari#software` },
    }),
    breadcrumbNode('/work/wenari', 'Wenari'),
  ),
};

const occiboDescription =
  'Merouane Belmokhtar’s IndieKidz work: Occibo asset exports cut from ~860 MB to ~150 MB, with verified deletion, account recovery and Grafana monitoring.';

const occiboOrganizationNode: Record<string, unknown> = {
  '@type': 'Organization',
  name: 'IndieKidz GmbH',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Berlin',
    addressCountry: 'DE',
  },
};

const occiboMetadata: PageMetadata = {
  title: 'Occibo — smaller book export archives — Merouane Belmokhtar',
  description: occiboDescription,
  path: '/work/occibo',
  type: 'article',
  markdownPath: MARKDOWN_MIRROR_PATHS['/work/occibo'],
  image: routeOgImage(
    '/og/occibo.png',
    'Occibo case study by Merouane Belmokhtar — smaller book export archives and production engineering at IndieKidz.',
  ),
  jsonLd: schemaGraph(
    personNode,
    websiteNode,
    articleNode({
      path: '/work/occibo',
      projectId: 'occibo',
      description: occiboDescription,
      about: occiboOrganizationNode,
    }),
    breadcrumbNode('/work/occibo', 'Occibo Studio'),
  ),
};

const climateCraftDescription =
  'Merouane Belmokhtar built ClimateCraft solo for Project 2042: a playable Minecraft climate mod in two weeks and 400+ organic downloads.';

const climateCraftSoftwareNode: Record<string, unknown> = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/work/climatecraft#software`,
  name: 'ClimateCraft — CO₂ Reduce: Bedrock Edition',
  description:
    'A Minecraft survival and environmental simulation mod that turns a live CO₂ system into gameplay.',
  applicationCategory: 'GameApplication',
  operatingSystem: 'Minecraft Bedrock',
  url: 'https://www.curseforge.com/minecraft-bedrock/addons/climatecraft',
  sameAs: ['https://github.com/ReduceCO2Now-com/ClimateCraft'],
  image: `${SITE_URL}/og/climatecraft.png`,
};

const climateCraftMetadata: PageMetadata = {
  title: 'ClimateCraft — a Minecraft climate mod — Merouane Belmokhtar',
  description: climateCraftDescription,
  path: '/work/climatecraft',
  type: 'article',
  markdownPath: MARKDOWN_MIRROR_PATHS['/work/climatecraft'],
  image: routeOgImage(
    '/og/climatecraft.png',
    'ClimateCraft case study by Merouane Belmokhtar — a Minecraft climate mod with 400+ organic downloads.',
  ),
  jsonLd: schemaGraph(
    personNode,
    websiteNode,
    climateCraftSoftwareNode,
    articleNode({
      path: '/work/climatecraft',
      projectId: 'climatecraft',
      description: climateCraftDescription,
      about: { '@id': `${SITE_URL}/work/climatecraft#software` },
    }),
    breadcrumbNode('/work/climatecraft', 'ClimateCraft'),
  ),
};

const yakDescription =
  'Merouane Belmokhtar’s Yak pull requests fix default className handling for falsy CSS conditions and add build-time diagnostics for dynamic selectors.';

const yakSoftwareNode: Record<string, unknown> = {
  '@type': 'SoftwareSourceCode',
  '@id': `${SITE_URL}/open-source/yak#software`,
  name: 'Yak',
  description:
    'A zero-runtime CSS-in-JS compiler for React and Solid with a styled-components API, written in Rust and powered by SWC.',
  codeRepository: 'https://github.com/galaxuslabs/yak',
  url: 'https://yak.style/',
  programmingLanguage: 'Rust',
};

const yakMetadata: PageMetadata = {
  title: 'Yak pull requests — Rust and SWC — Merouane Belmokhtar',
  description: yakDescription,
  path: '/open-source/yak',
  type: 'article',
  markdownPath: MARKDOWN_MIRROR_PATHS['/open-source/yak'],
  image: routeOgImage(
    '/og/yak.png',
    'Yak pull requests by Merouane Belmokhtar — Rust and SWC contributions to an open-source CSS-in-JS compiler.',
  ),
  jsonLd: schemaGraph(
    personNode,
    websiteNode,
    yakSoftwareNode,
    articleNode({
      path: '/open-source/yak',
      projectId: 'yak',
      description: yakDescription,
      articleType: 'TechArticle',
      about: { '@id': `${SITE_URL}/open-source/yak#software` },
    }),
    breadcrumbNode('/open-source/yak', 'Yak pull requests'),
  ),
};

const notFoundMetadata: PageMetadata = {
  title: 'Page not found — Merouane Belmokhtar',
  description: `The page you were looking for isn’t in ${profile.name}’s portfolio.`,
  path: '/404',
  type: 'website',
  image: defaultImage,
  noIndex: true,
};

export const pageMetadata: Record<string, PageMetadata> = {
  '/': homeMetadata,
  '/work/wenari': wenariMetadata,
  '/work/occibo': occiboMetadata,
  '/work/climatecraft': climateCraftMetadata,
  '/open-source/yak': yakMetadata,
  '/404': notFoundMetadata,
};

export function getPageMetadata(pathname: string): PageMetadata {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return pageMetadata[normalizedPath] ?? notFoundMetadata;
}
