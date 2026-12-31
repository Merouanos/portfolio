import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from '../lib/constants';
import { AGENT_FILE_PATHS, MARKDOWN_MIRROR_PATHS } from '../content/agentPaths';
import {
  type buildProfileData,
  renderAgentFiles,
  renderAtomFeed,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderMarkdownMirrors,
  renderProfileJson,
} from '../content/agentFiles';
import { capabilityGroups, coreStack } from '../content/capabilities';
import { documents } from '../content/documents';
import { education, experience } from '../content/experience';
import { aboutBio, recruiterFaq } from '../content/faq';
import { sectionNav } from '../content/navigation';
import { yakPullRequests, yakRepo } from '../content/openSource';
import {
  ARTICLE_MODIFIED,
  getPageMetadata,
  PRERENDER_ROUTES,
} from '../content/pageMetadata';
import { alsoBuilt, portfolioProjects, wenariTraceSteps } from '../content/portfolio';
import { highlights, profile, socials } from '../content/profile';
import { principles } from '../content/principles';
import { portfolioTestimonials } from '../content/testimonials';
import {
  aetherWatchProject,
  climateCraftProject,
  freelanceWork,
  occiboProject,
  wenariProject,
} from '../content/projects';
import { wenariScreens } from '../content/wenari';

const publicPath = (href: string) => `public${href}`;

const KNOWN_ROUTES = [
  '/',
  '/work/wenari',
  '/work/occibo',
  '/work/climatecraft',
  '/open-source/yak',
];

const KNOWN_HASH_TARGETS = new Set([
  'work',
  'wenari',
  'occibo',
  'climatecraft',
  'yak',
  'open-source',
  'about',
  'experience',
  'beyond-code',
  'recognition',
  'contact',
  'top',
]);

function expectInternalHrefResolves(href: string): void {
  if (/^https?:\/\//.test(href)) return;
  if (href.startsWith('mailto:')) return;

  if (href.startsWith('/#')) {
    expect(KNOWN_HASH_TARGETS.has(href.slice(2))).toBe(true);
    return;
  }

  if (href.startsWith('/documents/') || href.startsWith('/images/')) {
    expect(existsSync(publicPath(href))).toBe(true);
    return;
  }

  expect(KNOWN_ROUTES).toContain(href);
}

describe('Portfolio content integrity', () => {
  it('keeps unique identifiers across data-driven sections', () => {
    const ids = [
      ...principles.map((item) => item.id),
      ...experience.map((item) => item.id),
      ...education.map((item) => item.id),
      ...capabilityGroups.map((item) => item.id),
      ...documents.map((item) => item.id),
      ...sectionNav.map((item) => item.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThan(20);
  });

  it('links every internal project, freelance and open-source destination to a real route or file', () => {
    const projects = [wenariProject, occiboProject, climateCraftProject, aetherWatchProject];
    for (const project of projects) {
      expectInternalHrefResolves(project.caseStudy.href);
      for (const link of project.externalLinks) expectInternalHrefResolves(link.href);
      if (project.image) expect(existsSync(publicPath(project.image.src))).toBe(true);
    }
    for (const link of freelanceWork.links) expectInternalHrefResolves(link.href);

    expect(yakRepo.url).toBe('https://github.com/galaxuslabs/yak');
    for (const pr of yakPullRequests) {
      expect(pr.url).toBe(`https://github.com/galaxuslabs/yak/pull/${pr.number}`);
      if (pr.issue) expect(pr.issue.url).toBe(`https://github.com/galaxuslabs/yak/issues/${pr.issue.number}`);
      expect(pr.status).toBe('open');
    }
  });

  it('keeps the evidence index complete and the secondary work concise', () => {
    expect(portfolioProjects.map((project) => project.id)).toEqual([
      'wenari',
      'occibo',
      'climatecraft',
      'yak',
    ]);

    for (const project of portfolioProjects) {
      expect(project.meta.trim()).not.toBe('');
      expect(project.problem.trim()).not.toBe('');
      expect(project.work.trim()).not.toBe('');
      expect(project.result.trim()).not.toBe('');
      expect(project.bullets.length).toBeLessThanOrEqual(3);
      expect(project.links.length).toBeGreaterThan(0);
      expect(existsSync(publicPath(project.image.src))).toBe(true);
      for (const link of project.links) expectInternalHrefResolves(link.href);
    }

    expect(highlights.map((item) => item.href)).toEqual([
      '/work/wenari',
      '/work/occibo',
      '/work/climatecraft',
      '/open-source/yak',
    ]);
    for (const item of highlights) expectInternalHrefResolves(item.href);
    for (const social of socials) expect(social.href.startsWith('https://')).toBe(true);
    for (const item of coreStack) {
      expect(
        capabilityGroups.some((group) => group.items.includes(item)),
        `${item} exists in capability groups`,
      ).toBe(true);
    }

    expect(wenariTraceSteps).toHaveLength(4);
    expect(wenariTraceSteps.map((step) => step.title)).toEqual(['Enter', 'API', 'Review', 'Save']);
    for (const step of wenariTraceSteps) {
      expect(step.image, `${step.title} trace image`).toBeDefined();
      if (!step.image) continue;
      expect(existsSync(publicPath(step.image.src))).toBe(true);
      expect(step.image.width).toBeGreaterThan(0);
      expect(step.image.height).toBeGreaterThan(0);
      expect(step.image.alt.trim().length).toBeGreaterThan(10);
    }
    expect(new Set(wenariTraceSteps.map((step) => step.image?.src)).size).toBe(4);

    expect(alsoBuilt.map((item) => item.title)).toEqual(['AetherWatch', 'US client landing page']);
    expect(alsoBuilt.every((item) => item.links.length > 0)).toBe(true);
    expect(portfolioTestimonials).toHaveLength(2);
    for (const testimonial of portfolioTestimonials) {
      for (const link of testimonial.links) expectInternalHrefResolves(link.href);
    }
  });

  it('ships every professional document with real PDFs and rendered page previews', () => {
    expect(documents.map((doc) => doc.id)).toEqual(['certificate', 'recommendation', 'cv']);
    for (const doc of documents) {
      expect(doc.fileHref.startsWith('/documents/')).toBe(true);
      expect(existsSync(publicPath(doc.fileHref))).toBe(true);
      expect(doc.pages.length).toBeGreaterThan(0);
      for (const page of doc.pages) {
        expect(existsSync(publicPath(page.src))).toBe(true);
        expect(existsSync(publicPath(page.srcSmall))).toBe(true);
      }
    }
  });

  it('includes all Wenari product screens referenced by the case study', () => {
    expect(wenariScreens.length).toBeGreaterThanOrEqual(4);
    for (const screen of wenariScreens) {
      expect(existsSync(publicPath(screen.src))).toBe(true);
    }
  });

  it('uses https for every external link', () => {
    const external = [
      ...yakPullRequests.flatMap((pr) => [pr.url, pr.issue?.url ?? '']),
      ...documents.flatMap(() => []),
      ...freelanceWork.links.map((link) => link.href),
      wenariProject.externalLinks[0]?.href ?? '',
    ].filter(Boolean);
    for (const href of external) {
      expect(href.startsWith('https://')).toBe(true);
    }
  });
});

describe('SEO metadata and discovery', () => {
  it('keeps complete, route-specific metadata and structured data for every indexable route', () => {
    for (const route of PRERENDER_ROUTES) {
      const metadata = getPageMetadata(route);
      expect(metadata.path).toBe(route);
      expect(metadata.title.length).toBeGreaterThan(15);
      expect(metadata.description.length).toBeGreaterThan(50);
      expect(metadata.noIndex).toBeUndefined();
      expect(['website', 'article', 'profile']).toContain(metadata.type);
      expect(metadata.image.src.startsWith(SITE_URL)).toBe(true);
      expect(existsSync(publicPath(metadata.image.src.slice(SITE_URL.length)))).toBe(true);
      expect(metadata.image.width).toBe(1200);
      expect(metadata.image.height).toBe(630);
      expect(metadata.image.alt.trim().length).toBeGreaterThan(20);
      expect(metadata.markdownPath).toBe(MARKDOWN_MIRROR_PATHS[route]);

      expect(metadata.jsonLd).toBeDefined();
      const graph = (metadata.jsonLd as {
        '@graph': Array<Record<string, unknown> & { '@type': string }>;
      })['@graph'];
      const types = graph.map((node) => node['@type']);
      expect(types).toContain('Person');
      expect(types).toContain('WebSite');
      if (route === '/') {
        expect(types).toContain('ProfilePage');
        expect(types).toContain('FAQPage');
        expect(types).not.toContain('Article');
      } else {
        expect(types).toContain('BreadcrumbList');
        expect(types.some((type) => type === 'Article' || type === 'TechArticle')).toBe(true);
      }

      const person = graph.find((node) => node['@type'] === 'Person');
      expect(person?.['worksFor']).toEqual({
        '@type': 'Organization',
        name: 'Project 2042',
      });
      expect(person?.['hasOccupation']).toMatchObject({
        '@type': 'Occupation',
        name: profile.role,
        skills: expect.arrayContaining(['TypeScript', 'React', 'PostgreSQL']),
      });
      expect(person?.['seeks']).toEqual({
        '@type': 'Demand',
        name: profile.availability,
      });
      expect(person?.['disambiguatingDescription']).toBe(aboutBio);
      expect(person?.['sameAs']).toEqual(socials.map((social) => social.href));
    }

    const homeGraph = (
      getPageMetadata('/').jsonLd as {
        '@graph': Array<Record<string, unknown> & { '@type': string }>;
      }
    )['@graph'];
    const faqNode = homeGraph.find((node) => node['@type'] === 'FAQPage');
    const faqQuestions = (faqNode?.['mainEntity'] ?? []) as Array<{
      name: string;
      acceptedAnswer: { text: string };
    }>;
    expect(faqQuestions.map((item) => item.name)).toEqual(
      recruiterFaq.map((item) => item.question),
    );
    expect(faqQuestions.map((item) => item.acceptedAnswer.text)).toEqual(
      recruiterFaq.map((item) => item.answer),
    );

    const wenariTypes = (
      getPageMetadata('/work/wenari').jsonLd as { '@graph': Array<{ '@type': string }> }
    )['@graph'].map((node) => node['@type']);
    expect(wenariTypes).toContain('SoftwareApplication');
    expect(wenariTypes).toContain('Article');

    const occiboTypes = (
      getPageMetadata('/work/occibo').jsonLd as { '@graph': Array<{ '@type': string }> }
    )['@graph'].map((node) => node['@type']);
    expect(occiboTypes).toContain('Article');

    const climateTypes = (
      getPageMetadata('/work/climatecraft').jsonLd as { '@graph': Array<{ '@type': string }> }
    )['@graph'].map((node) => node['@type']);
    expect(climateTypes).toContain('Article');
    expect(climateTypes).toContain('SoftwareApplication');

    const yakTypes = (
      getPageMetadata('/open-source/yak').jsonLd as { '@graph': Array<{ '@type': string }> }
    )['@graph'].map((node) => node['@type']);
    expect(yakTypes).toContain('TechArticle');
    expect(yakTypes).toContain('SoftwareSourceCode');
    expect(yakTypes).not.toContain('Article');

    const notFound = getPageMetadata('/missing-page');
    expect(notFound.path).toBe('/404');
    expect(notFound.noIndex).toBe(true);
    expect(notFound.markdownPath).toBeUndefined();
    expect(notFound.jsonLd).toBeUndefined();
    expect(getPageMetadata('/404').noIndex).toBe(true);
    expect(getPageMetadata('/work/wenari/').path).toBe('/work/wenari');
  });

  it('publishes robots.txt with explicit AI crawler access and a sitemap covering every indexable route', () => {
    const robots = readFileSync('public/robots.txt', 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://merouanos.com/sitemap.xml');
    for (const crawler of [
      'GPTBot',
      'OAI-SearchBot',
      'ChatGPT-User',
      'ClaudeBot',
      'Claude-User',
      'Claude-SearchBot',
      'PerplexityBot',
      'Perplexity-User',
      'Google-Extended',
      'Applebot-Extended',
      'CCBot',
      'meta-externalagent',
      'Amazonbot',
    ]) {
      expect(robots).toContain(`User-agent: ${crawler}`);
    }
    expect(robots).not.toMatch(/^Disallow:/m);

    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(locations).toEqual(PRERENDER_ROUTES.map((route) => `${SITE_URL}${route}`));
    expect(sitemap).not.toContain('/404');
  });

  it('publishes an IndexNow key file matching the submission script identity', () => {
    const key = '459f1e99a70a611c0001d5f578c66b75';
    const keyPath = publicPath(`/${key}.txt`);
    expect(existsSync(keyPath)).toBe(true);
    expect(readFileSync(keyPath, 'utf8').trim()).toBe(key);
    expect(existsSync('scripts/indexnow.mjs')).toBe(true);
  });
});

describe('Agent and AI discovery files', () => {
  it('generates llms.txt with a quotable third-person bio, routes, mirrors and contact details', () => {
    const llms = renderLlmsTxt();
    expect(llms.startsWith('# Merouane Belmokhtar — Full-Stack Product Engineer')).toBe(true);
    expect(llms).toContain('## About Merouane');
    expect(llms).toContain(aboutBio);
    expect(llms).toContain(`[${profile.email}](mailto:${profile.email})`);
    expect(llms).toContain(`[${profile.phone}](${profile.phoneHref})`);
    expect(llms).toContain(`https://merouanos.com${AGENT_FILE_PATHS.profileJson}`);
    expect(llms).toContain(`https://merouanos.com${AGENT_FILE_PATHS.llmsFull}`);
    expect(llms).toContain(`https://merouanos.com${AGENT_FILE_PATHS.feed}`);
    for (const route of PRERENDER_ROUTES.filter((route) => route !== '/')) {
      expect(llms).toContain(`https://merouanos.com${route}`);
    }
    for (const mirrorPath of Object.values(MARKDOWN_MIRROR_PATHS)) {
      expect(llms).toContain(`https://merouanos.com${mirrorPath}`);
    }
    expect(llms).not.toContain('undefined');
  });

  it('renders complete Markdown mirrors for every live route with canonical front matter', () => {
    const mirrors = renderMarkdownMirrors();
    expect(mirrors.map((mirror) => mirror.route)).toEqual([...PRERENDER_ROUTES]);

    for (const mirror of mirrors) {
      const metadata = getPageMetadata(mirror.route);
      expect(mirror.path).toBe(MARKDOWN_MIRROR_PATHS[mirror.route]);
      expect(mirror.content.startsWith('---\n')).toBe(true);
      expect(mirror.content).toContain(`title: ${JSON.stringify(metadata.title)}`);
      expect(mirror.content).toContain(`description: ${JSON.stringify(metadata.description)}`);
      expect(mirror.content).toContain(`canonical: ${JSON.stringify(`${SITE_URL}${mirror.route}`)}`);
      expect(mirror.content).toContain('## Contact');
      expect(mirror.content).toContain(profile.email);
    }

    const wenari = mirrors.find((mirror) => mirror.route === '/work/wenari');
    expect(wenari?.content).toContain('## Inside the app');
    expect(wenari?.content).toContain('140+ currencies');

    const occibo = mirrors.find((mirror) => mirror.route === '/work/occibo');
    expect(occibo?.content).toContain('## Asset exports: smaller archives');
    expect(occibo?.content).toContain('roughly 83% smaller');

    const climatecraft = mirrors.find((mirror) => mirror.route === '/work/climatecraft');
    expect(climatecraft?.content).toContain('## How CO₂ drives the game world');
    expect(climatecraft?.content).toContain('400+ organic downloads');

    const yak = mirrors.find((mirror) => mirror.route === '/open-source/yak');
    expect(yak?.content).toContain('PR #871');
    expect(yak?.content).toContain('PR #872');
    expect(yak?.content).toContain('https://github.com/galaxuslabs/yak/pull/871');
  });

  it('renders llms-full.txt with every page mirror and front matter', () => {
    const llmsFull = renderLlmsFullTxt();
    expect(llmsFull).toContain('# Merouane Belmokhtar — Full portfolio text');
    expect(llmsFull).toContain(`Agent index: [llms.txt](${SITE_URL}${AGENT_FILE_PATHS.llms})`);
    expect(llmsFull).toContain(`Profile JSON: [profile.json](${SITE_URL}${AGENT_FILE_PATHS.profileJson})`);
    for (const mirror of renderMarkdownMirrors()) {
      expect(llmsFull).toContain(mirror.content.trim());
    }
  });

  it('builds valid profile.json with verified identity, links, projects and FAQ', () => {
    const raw = renderProfileJson();
    const data = JSON.parse(raw) as ReturnType<typeof buildProfileData>;
    expect(data.name).toBe('Merouane Belmokhtar');
    expect(data.firstName).toBe('Merouane');
    expect(data.role).toBe(profile.role);
    expect(data.bio).toBe(aboutBio);
    expect(data.lastUpdated).toBe(ARTICLE_MODIFIED);
    expect(data.canonicalUrl).toBe(`${SITE_URL}/`);
    expect(data.availability).toBe(profile.availability);
    expect(data.location.city).toBe('Blida');
    expect(data.location.country).toBe('Algeria');
    expect(data.contact.email).toBe(profile.email);
    expect(data.contact.phone).toBe(profile.phone);
    expect(data.contact.phoneE164).toBe('+213562745735');
    expect(data.contact.cv).toBe(`${SITE_URL}${profile.cvHref}`);
    expect(data.contact.profiles.map((item) => item.label)).toEqual([
      'GitHub',
      'LinkedIn',
      'Upwork',
    ]);
    expect(data.experience[0]?.role).toBe('Software and Systems Engineer');
    expect(data.projects.map((project) => project.id)).toEqual([
      'wenari',
      'occibo',
      'climatecraft',
      'yak',
    ]);
    for (const project of data.projects) {
      expect(project.caseStudy.startsWith(SITE_URL)).toBe(true);
      expect(project.markdownMirror).toMatch(/^https:\/\/merouanos\.com\/.+\.md$/);
      expect(project.links.length).toBeGreaterThan(0);
    }
    expect(data.faq).toEqual(recruiterFaq);
    expect(data.pages).toHaveLength(PRERENDER_ROUTES.length);
    for (const page of data.pages) {
      expect(page.markdown).toMatch(/^https:\/\/merouanos\.com\/.+\.md$/);
    }
  });

  it('renders an Atom feed listing every case study and Markdown mirror', () => {
    const feed = renderAtomFeed();
    expect(feed.startsWith('<?xml version="1.0" encoding="utf-8"?>')).toBe(true);
    expect(feed).toContain('<feed xmlns="http://www.w3.org/2005/Atom">');
    expect(feed).toContain(
      '<link rel="self" type="application/atom+xml" href="https://merouanos.com/feed.xml" />',
    );
    expect(feed).toContain(`<updated>${ARTICLE_MODIFIED}T00:00:00Z</updated>`);
    const caseStudyRoutes = PRERENDER_ROUTES.filter((route) => route !== '/');
    expect((feed.match(/<entry>/g) ?? []).length).toBe(caseStudyRoutes.length);
    for (const route of caseStudyRoutes) {
      const metadata = getPageMetadata(route);
      expect(feed).toContain(`<id>${SITE_URL}${route}</id>`);
      expect(feed).toContain(`<published>2026-12-29T00:00:00Z</published>`);
      expect(feed).toContain(
        `<link rel="related" type="text/markdown" href="${SITE_URL}${metadata.markdownPath ?? ''}" />`,
      );
      expect(feed).toContain(`href="${SITE_URL}${route}"`);
    }
    expect(feed).not.toContain('<title>undefined');
  });

  it('returns every generated agent file from one shared build source', () => {
    const files = renderAgentFiles();
    expect(files.map((file) => file.path)).toEqual([
      AGENT_FILE_PATHS.llms,
      AGENT_FILE_PATHS.llmsFull,
      AGENT_FILE_PATHS.profileJson,
      AGENT_FILE_PATHS.feed,
      ...Object.values(MARKDOWN_MIRROR_PATHS),
    ]);
    for (const file of files) {
      expect(file.content.length).toBeGreaterThan(100);
    }
  });
});
