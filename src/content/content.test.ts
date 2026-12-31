import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from '../lib/constants';
import { capabilityGroups, coreStack } from '../content/capabilities';
import { documents } from '../content/documents';
import { education, experience } from '../content/experience';
import { sectionNav } from '../content/navigation';
import { yakPullRequests, yakRepo } from '../content/openSource';
import { getPageMetadata, PRERENDER_ROUTES } from '../content/pageMetadata';
import { alsoBuilt, portfolioProjects, wenariTraceSteps } from '../content/portfolio';
import { highlights, socials } from '../content/profile';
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

      expect(metadata.jsonLd).toBeDefined();
      const graph = (metadata.jsonLd as { '@graph': Array<{ '@type': string }> })['@graph'];
      const types = graph.map((node) => node['@type']);
      expect(types).toContain('Person');
      expect(types).toContain('WebSite');
      if (route === '/') {
        expect(types).toContain('ProfilePage');
        expect(types).not.toContain('Article');
      } else {
        expect(types).toContain('BreadcrumbList');
        expect(types.some((type) => type === 'Article' || type === 'TechArticle')).toBe(true);
      }
    }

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
    expect(notFound.jsonLd).toBeUndefined();
    expect(getPageMetadata('/404').noIndex).toBe(true);
    expect(getPageMetadata('/work/wenari/').path).toBe('/work/wenari');
  });

  it('publishes robots.txt and a sitemap covering every indexable route', () => {
    const robots = readFileSync('public/robots.txt', 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://merouanos.com/sitemap.xml');

    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    expect(locations).toEqual(PRERENDER_ROUTES.map((route) => `${SITE_URL}${route}`));
    expect(sitemap).not.toContain('/404');
  });
});
