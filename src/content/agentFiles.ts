import { SITE_URL } from '../lib/constants';
import { AGENT_FILE_PATHS, MARKDOWN_MIRROR_PATHS } from './agentPaths';
import { beyondCodeCards, beyondCodeIntro, languages } from './beyondCode';
import { capabilitiesIntro, capabilityGroups, coreStack } from './capabilities';
import {
  climateCraftBrief,
  climateCraftHero,
  climateCraftStack,
  climateCraftSystems,
  co2Effects,
  co2Loop,
} from './climatecraft';
import { documents } from './documents';
import { education, experience, experienceIntro, experienceNote } from './experience';
import { aboutBio, recruiterFaq } from './faq';
import {
  assetCompressionFlow,
  occiboContext,
  occiboHero,
  occiboOutcome,
  occiboWork,
  safeDeletionFlow,
} from './occibo';
import {
  prStatusVerifiedOn,
  yakApproach,
  yakCodeExamples,
  yakMetrics,
  yakPullRequests,
  yakRepo,
  yakTakeaways,
} from './openSource';
import {
  ARTICLE_MODIFIED,
  ARTICLE_PUBLISHED,
  PRERENDER_ROUTES,
  getPageMetadata,
  type PageMetadata,
} from './pageMetadata';
import {
  alsoBuilt,
  getPortfolioProject,
  portfolioProjects,
  wenariTraceSteps,
  type PortfolioProject,
} from './portfolio';
import { highlights, profile, socials } from './profile';
import { principles } from './principles';
import { featuredRecommendation, featuredRecommendationSupporting } from './recommendations';
import { portfolioTestimonials } from './testimonials';
import {
  wenariArchitecture,
  wenariDecisions,
  wenariHero,
  wenariLessons,
  wenariPillars,
  wenariProblem,
  wenariScreens,
  wenariStack,
} from './wenari';

const CASE_STUDY_PATHS = {
  wenari: '/work/wenari',
  occibo: '/work/occibo',
  climatecraft: '/work/climatecraft',
  yak: '/open-source/yak',
} as const satisfies Record<PortfolioProject['id'], keyof typeof MARKDOWN_MIRROR_PATHS>;

export interface MarkdownMirror {
  route: (typeof PRERENDER_ROUTES)[number];
  path: string;
  content: string;
}

export interface AgentFile {
  path: string;
  content: string;
}

function absoluteUrl(pathOrUrl: string): string {
  if (/^(https?:|mailto:|tel:)/.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

function mdLink(label: string, href: string): string {
  return `[${label}](${absoluteUrl(href)})`;
}

function mdList(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join('\n');
}

function codeBlock(language: string, value: string): string {
  return `\`\`\`${language}\n${value}\n\`\`\``;
}

function xmlEscape(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function frontMatter(metadata: PageMetadata): string {
  return [
    '---',
    `title: ${JSON.stringify(metadata.title)}`,
    `description: ${JSON.stringify(metadata.description)}`,
    `canonical: ${JSON.stringify(absoluteUrl(metadata.path))}`,
    `updated: ${JSON.stringify(ARTICLE_MODIFIED)}`,
    '---',
  ].join('\n');
}

function proofLinksMarkdown(project: PortfolioProject, route: string): string {
  const links = project.links.filter((link) => link.href !== route);
  if (links.length === 0) return '';
  return `## Proof and links\n\n${links
    .map((link) => `- ${mdLink(link.label, link.href)}`)
    .join('\n')}`;
}

function contactMarkdown(): string {
  return [
    '## Contact',
    '',
    `- **Email:** ${mdLink(profile.email, `mailto:${profile.email}`)}`,
    `- **Phone:** ${mdLink(profile.phone, profile.phoneHref)}`,
    `- **Location:** ${profile.location.label} (${profile.location.utcOffset})`,
    `- **Availability:** ${profile.availability}`,
    `- **CV:** ${mdLink('Download CV (PDF)', profile.cvHref)}`,
    `- **Profiles:** ${socials.map((social) => mdLink(social.label, social.href)).join(' · ')}`,
  ].join('\n');
}

function renderHomeMarkdown(metadata: PageMetadata): string {
  const sections: string[] = [];

  sections.push(frontMatter(metadata));
  sections.push('# Merouane Belmokhtar — Full-Stack Product Engineer');
  sections.push(`## About Merouane\n\n${aboutBio}`);
  sections.push(
    [
      `- **Role:** ${profile.role}`,
      `- **Location:** ${profile.location.label} (${profile.location.utcOffset})`,
      `- **Availability:** ${profile.availability}`,
      `- **Email:** ${mdLink(profile.email, `mailto:${profile.email}`)}`,
      `- **Phone:** ${mdLink(profile.phone, profile.phoneHref)}`,
      `- **CV:** ${mdLink('Download CV (PDF)', profile.cvHref)}`,
      `- **Profiles:** ${socials.map((social) => mdLink(social.label, social.href)).join(' · ')}`,
    ].join('\n'),
  );

  sections.push(
    `## Selected outcomes\n\n${highlights
      .map((item) => `- ${mdLink(`${item.kicker} — ${item.text}`, item.href)}`)
      .join('\n')}`,
  );

  const workSections = portfolioProjects.map((project) => {
    const lines = [
      `### ${project.title}`,
      '',
      `*${project.meta}*`,
      '',
      `- **Problem:** ${project.problem}`,
      `- **Work:** ${project.work}`,
      `- **Result:** ${project.result}`,
      '',
      mdList(project.bullets),
      '',
      `**Links:** ${project.links.map((link) => mdLink(link.label, link.href)).join(' · ')}`,
      '',
      `**Case study:** ${mdLink('Read the full case study', CASE_STUDY_PATHS[project.id])}`,
    ];
    return lines.join('\n');
  });
  sections.push(`## Work\n\n${workSections.join('\n\n')}`);
  sections.push(
    `### Wenari trace: one expense, from entry to ledger\n\n${wenariTraceSteps
      .map((step) => `${step.number}. **${step.title}** — ${step.summary}`)
      .join('\n')}`,
  );

  sections.push(
    `## Also built\n\n${alsoBuilt
      .map(
        (item) =>
          `### ${item.title}\n\n${item.description}\n\n${item.links
            .map((link) => mdLink(link.label, link.href))
            .join(' · ')}`,
      )
      .join('\n\n')}`,
  );

  const experienceSections = experience.map((entry) => {
    const parts = [
      `### ${entry.role} — ${entry.org}`,
      '',
      `*${entry.period} · ${entry.orgNote}*`,
      '',
      entry.summary,
    ];
    if (entry.tags?.length) parts.push(`**Skills:** ${entry.tags.join(', ')}`);
    if (entry.caseStudy) {
      parts.push(`**Case study:** ${mdLink(entry.caseStudy.label, entry.caseStudy.href)}`);
    }
    return parts.join('\n\n');
  });
  sections.push(
    `## Experience\n\n${experienceIntro}\n\n${experienceSections.join(
      '\n\n',
    )}\n\n${experienceNote}`,
  );
  sections.push(
    `### Education\n\n${education
      .map(
        (entry) =>
          `- **${entry.qualification}** — ${entry.institution} (${entry.period}${
            entry.note ? `; ${entry.note}` : ''
          })`,
      )
      .join('\n')}`,
  );

  sections.push(
    `## Skills\n\n${capabilitiesIntro}\n\n**Core stack:** ${coreStack.join(', ')}\n\n${capabilityGroups
      .map((group) => `### ${group.label}\n\n${group.items.join(', ')}`)
      .join('\n\n')}`,
  );

  sections.push(
    `## Principles\n\n${principles
      .map((principle) => `### ${principle.title}\n\n${principle.example}`)
      .join('\n\n')}`,
  );

  sections.push(
    `## Beyond code\n\n${beyondCodeIntro}\n\n${beyondCodeCards
      .map((card) => {
        const parts = [`### ${card.title} (${card.kicker})`, '', card.body];
        if (card.meta?.length) parts.push(card.meta.join(' · '));
        if (card.testimonial) {
          parts.push(
            `> “${card.testimonial.quote}” — ${card.testimonial.author}, ${card.testimonial.role}`,
          );
        }
        return parts.join('\n\n');
      })
      .join('\n\n')}\n\n### Languages\n\n${languages
      .map(
        (language) =>
          `- **${language.name}** — ${language.level}${language.note ? ` (${language.note})` : ''}`,
      )
      .join('\n')}`,
  );

  const testimonialSections = portfolioTestimonials
    .map(
      (testimonial) =>
        `### ${testimonial.author} — ${testimonial.role}\n\n> “${testimonial.quote}”\n\n${testimonial.links
          .map((link) => mdLink(link.label, link.href))
          .join(' · ')}`,
    )
    .join('\n\n');
  sections.push(
    `## Recognition and recommendations\n\n> “${featuredRecommendation.quote} ${
      featuredRecommendation.emphasis
    }” — ${featuredRecommendation.author}, ${featuredRecommendation.role}, ${
      featuredRecommendation.org
    } (${featuredRecommendation.date})\n\n${featuredRecommendationSupporting}\n\n${testimonialSections}`,
  );
  sections.push(
    `### Professional documents\n\n${documents
      .map(
        (document) =>
          `- ${mdLink(`${document.title} (${document.fileMeta})`, document.fileHref)} — ${
            document.description
          }`,
      )
      .join('\n')}`,
  );

  sections.push(
    `## Recruiter FAQ\n\n${recruiterFaq
      .map((item) => `### ${item.question}\n\n${item.answer}`)
      .join('\n\n')}`,
  );
  sections.push(contactMarkdown());

  return `${sections.join('\n\n')}\n`;
}

function renderWenariMarkdown(metadata: PageMetadata): string {
  const project = getPortfolioProject('wenari');
  const selectedScreens = wenariScreens.filter((screen) =>
    ['home', 'log', 'categories', 'currencies'].includes(screen.id),
  );
  const sections: string[] = [
    frontMatter(metadata),
    `# ${project.title}`,
    `*${wenariHero.eyebrow}*`,
    wenariHero.lede,
    wenariHero.meta.map((item) => `- **${item.label}:** ${item.value}`).join('\n'),
    wenariHero.metrics.map((metric) => `- **${metric.value}** — ${metric.label}`).join('\n'),
    `![${project.image.alt}](${absoluteUrl(project.image.src)})`,
    `## ${wenariProblem.title}`,
    wenariProblem.paragraphs.join('\n\n'),
    `## Product pillars\n\n${wenariPillars
      .map((pillar) => `### ${pillar.index} · ${pillar.title}\n\n${pillar.body}`)
      .join('\n\n')}`,
    `## ${wenariArchitecture.title}\n\n${wenariArchitecture.intro}\n\n${wenariArchitecture.flowNote}\n\n${wenariArchitecture.nodes
      .map(
        (node) =>
          `### ${node.index} · ${node.title} — ${node.subtitle}\n\n**Stack:** ${node.stack.join(
            ', ',
          )}\n\n${node.rationale}`,
      )
      .join('\n\n')}`,
    `## Key decisions and trade-offs\n\n${wenariDecisions
      .map(
        (decision) =>
          `### ${decision.index} · ${decision.title}\n\n**Problem:** ${decision.problem}\n\n**Decision:** ${decision.decision}\n\n**Outcome:** ${decision.outcome}`,
      )
      .join('\n\n')}`,
    `## Inside the app\n\n${selectedScreens
      .map(
        (screen) =>
          `### ${screen.title}\n\n![${screen.title}](${absoluteUrl(
            screen.src,
          )})\n\n${screen.caption}`,
      )
      .join('\n\n')}`,
    `## Stack and lessons from shipping\n\n**Stack:** ${wenariStack.join(
      ', ',
    )}\n\n${wenariLessons
      .map((lesson) => `### ${lesson.title}\n\n${lesson.body}`)
      .join('\n\n')}`,
  ];
  const proof = proofLinksMarkdown(project, metadata.path);
  if (proof) sections.push(proof);
  sections.push(contactMarkdown());
  return `${sections.join('\n\n')}\n`;
}

function renderOcciboMarkdown(metadata: PageMetadata): string {
  const project = getPortfolioProject('occibo');
  const exportWork = occiboWork.find((item) => item.index === '01');
  const deletionWork = occiboWork.find((item) => item.index === '03');
  const productionWork = occiboWork.filter((item) =>
    ['02', '04', '05', '06'].includes(item.index),
  );
  if (!exportWork || !deletionWork) throw new Error('Missing Occibo work entries.');
  const flow = (steps: typeof assetCompressionFlow) =>
    steps.map((step) => `${step.index}. **${step.label}** — ${step.detail}`).join('\n');
  const sections: string[] = [
    frontMatter(metadata),
    `# ${project.title}`,
    `*${occiboHero.eyebrow}*`,
    occiboHero.lede,
    occiboHero.meta.map((item) => `- **${item.label}:** ${item.value}`).join('\n'),
    occiboHero.metrics.map((metric) => `- **${metric.value}** — ${metric.label}`).join('\n'),
    `![${project.image.alt}](${absoluteUrl(project.image.src)})`,
    `## ${occiboContext.title}`,
    occiboContext.paragraphs.join('\n\n'),
    `> Note: ${occiboContext.productStatusNote}`,
    `## Asset exports: smaller archives\n\n${exportWork.body}\n\n${flow(
      assetCompressionFlow,
    )}`,
    `## Safer book deletion\n\n${deletionWork.body}\n\n${flow(safeDeletionFlow)}`,
    `## Production engineering beyond the happy path\n\n${productionWork
      .map((item) => `### ${item.index} · ${item.title}\n\n${item.body}\n\n*${item.tag}*`)
      .join('\n\n')}`,
    `## ${occiboOutcome.title}\n\n${occiboOutcome.body}\n\n${featuredRecommendationSupporting}\n\n> “${featuredRecommendation.quote} ${featuredRecommendation.emphasis}” — ${featuredRecommendation.author}, ${featuredRecommendation.role}, ${featuredRecommendation.org} · ${featuredRecommendation.date}`,
    `### Signed documents\n\n${occiboOutcome.documents
      .map((document) => `- ${mdLink(document.label, document.href)} (${document.meta})`)
      .join('\n')}`,
  ];
  const proof = proofLinksMarkdown(project, metadata.path);
  if (proof) sections.push(proof);
  sections.push(contactMarkdown());
  return `${sections.join('\n\n')}\n`;
}

function renderClimateCraftMarkdown(metadata: PageMetadata): string {
  const project = getPortfolioProject('climatecraft');
  const sections: string[] = [
    frontMatter(metadata),
    `# ${project.title}`,
    `*${climateCraftHero.eyebrow}*`,
    climateCraftHero.lede,
    climateCraftHero.meta.map((item) => `- **${item.label}:** ${item.value}`).join('\n'),
    climateCraftHero.metrics.map((metric) => `- **${metric.value}** — ${metric.label}`).join('\n'),
    `![${project.image.alt}](${absoluteUrl(project.image.src)})`,
    `## ${climateCraftBrief.title}`,
    climateCraftBrief.paragraphs.join('\n\n'),
    `> “${climateCraftBrief.quote.text}” — ${climateCraftBrief.quote.source}`,
    `## How CO₂ drives the game world\n\n${co2Loop
      .map((step) => `${step.index}. **${step.label}** — ${step.detail}`)
      .join('\n')}`,
    `## What changes in the world\n\n${co2Effects
      .map((effect) => `### ${effect.title}\n\n${effect.detail}`)
      .join('\n\n')}`,
    `## ${climateCraftSystems.title}\n\n${climateCraftSystems.paragraphs.join(
      '\n\n',
    )}\n\n${mdList(climateCraftSystems.points)}\n\n**Stack:** ${climateCraftStack.join(', ')}`,
  ];
  const proof = proofLinksMarkdown(project, metadata.path);
  if (proof) sections.push(proof);
  sections.push(contactMarkdown());
  return `${sections.join('\n\n')}\n`;
}

function renderYakMarkdown(metadata: PageMetadata): string {
  const project = getPortfolioProject('yak');
  const pullRequests = yakPullRequests
    .map((pullRequest) => {
      const lines = [
        `### PR #${pullRequest.number} · ${pullRequest.title} — ${pullRequest.status} (opened ${pullRequest.opened})`,
        '',
        pullRequest.summary,
        '',
        `- **Change:** ${pullRequest.change}`,
        `- **Stats:** ${pullRequest.stats}`,
        `- **Focus:** ${pullRequest.focus.join(', ')}`,
        `- **Pull request:** ${mdLink(`PR #${pullRequest.number}`, pullRequest.url)}`,
      ];
      if (pullRequest.issue) {
        lines.push(`- **Issue:** ${mdLink(`Issue #${pullRequest.issue.number}`, pullRequest.issue.url)}`);
      }
      return lines.join('\n');
    })
    .join('\n\n');
  const sections: string[] = [
    frontMatter(metadata),
    `# ${project.title}`,
    '*Open source · Rust + SWC*',
    project.work,
    [
      '- **Role:** Open-source contributor',
      '- **Timeline:** PRs opened 28–29 December 2026',
      `- **Repository:** ${mdLink(yakRepo.name, yakRepo.url)} — ${yakRepo.description}`,
      `- **Project site:** ${mdLink(yakRepo.site, yakRepo.site)}`,
    ].join('\n'),
    yakMetrics.map((metric) => `- **${metric.value}** — ${metric.label}`).join('\n'),
    `![${project.image.alt}](${absoluteUrl(project.image.src)})`,
    `## Pull requests\n\n${pullRequests}`,
    `## Code examples\n\n### ${yakCodeExamples.defaultClassName.title}\n\n${codeBlock(
      'text',
      `${yakCodeExamples.defaultClassName.before}\n\n${yakCodeExamples.defaultClassName.after}`,
    )}\n\n${yakCodeExamples.defaultClassName.note}\n\n### ${
      yakCodeExamples.dynamicSelector.title
    }\n\n${codeBlock('tsx', yakCodeExamples.dynamicSelector.source)}\n\n${
      yakCodeExamples.dynamicSelector.diagnostic
    }\n\n${yakCodeExamples.dynamicSelector.note}`,
    `## How I approached both fixes\n\n${yakApproach
      .map((step) => `${step.index}. **${step.title}** — ${step.detail}`)
      .join('\n')}`,
    `## Tests and current status\n\nPR #871 adds compiler fixtures for four output modes. PR #872 adds 47 parser tests and 16 selector fixtures. GitHub showed both pull requests open when I checked on ${prStatusVerifiedOn}.`,
    `## What I took away\n\n${yakTakeaways
      .map((takeaway) => `### ${takeaway.title}\n\n${takeaway.body}`)
      .join('\n\n')}`,
  ];
  const proof = proofLinksMarkdown(project, metadata.path);
  if (proof) sections.push(proof);
  sections.push(contactMarkdown());
  return `${sections.join('\n\n')}\n`;
}

export function renderMarkdownMirrors(): MarkdownMirror[] {
  return [
    {
      route: '/',
      path: MARKDOWN_MIRROR_PATHS['/'],
      content: renderHomeMarkdown(getPageMetadata('/')),
    },
    {
      route: '/work/wenari',
      path: MARKDOWN_MIRROR_PATHS['/work/wenari'],
      content: renderWenariMarkdown(getPageMetadata('/work/wenari')),
    },
    {
      route: '/work/occibo',
      path: MARKDOWN_MIRROR_PATHS['/work/occibo'],
      content: renderOcciboMarkdown(getPageMetadata('/work/occibo')),
    },
    {
      route: '/work/climatecraft',
      path: MARKDOWN_MIRROR_PATHS['/work/climatecraft'],
      content: renderClimateCraftMarkdown(getPageMetadata('/work/climatecraft')),
    },
    {
      route: '/open-source/yak',
      path: MARKDOWN_MIRROR_PATHS['/open-source/yak'],
      content: renderYakMarkdown(getPageMetadata('/open-source/yak')),
    },
  ];
}

export function buildProfileData() {
  return {
    version: 1,
    lastUpdated: ARTICLE_MODIFIED,
    canonicalUrl: `${SITE_URL}/`,
    name: profile.name,
    firstName: profile.firstName,
    role: profile.role,
    bio: aboutBio,
    location: {
      city: profile.location.city,
      country: profile.location.country,
      timeZone: profile.location.timeZone,
      utcOffset: profile.location.utcOffset,
      coordinates: profile.location.coords,
    },
    availability: profile.availability,
    contact: {
      email: profile.email,
      phone: profile.phone,
      phoneE164: profile.phoneHref.replace(/^tel:/, ''),
      website: `${SITE_URL}/`,
      cv: absoluteUrl(profile.cvHref),
      profiles: socials.map((social) => ({
        label: social.label,
        handle: social.handle,
        url: social.href,
      })),
    },
    skills: {
      coreStack: [...coreStack],
      groups: capabilityGroups.map((group) => ({
        label: group.label,
        items: [...group.items],
        ...(group.highlight ? { currentlyExploring: true } : {}),
      })),
    },
    languages: languages.map((language) => ({
      name: language.name,
      level: language.level,
      ...(language.note ? { note: language.note } : {}),
    })),
    experience: experience.map((entry) => ({
      period: entry.period,
      role: entry.role,
      organization: entry.org,
      location: entry.orgNote,
      summary: entry.summary,
      ...(entry.tags ? { tags: [...entry.tags] } : {}),
      ...(entry.caseStudy ? { caseStudy: absoluteUrl(entry.caseStudy.href) } : {}),
    })),
    education: education.map((entry) => ({
      qualification: entry.qualification,
      institution: entry.institution,
      period: entry.period,
      ...(entry.note ? { note: entry.note } : {}),
    })),
    projects: portfolioProjects.map((project) => ({
      id: project.id,
      title: project.title,
      meta: project.meta,
      problem: project.problem,
      work: project.work,
      result: project.result,
      bullets: [...project.bullets],
      caseStudy: absoluteUrl(CASE_STUDY_PATHS[project.id]),
      markdownMirror: absoluteUrl(MARKDOWN_MIRROR_PATHS[CASE_STUDY_PATHS[project.id]]),
      links: project.links
        .filter((link) => link.href !== CASE_STUDY_PATHS[project.id])
        .map((link) => ({
          label: link.label,
          url: absoluteUrl(link.href),
          ...(link.external ? { external: true } : {}),
        })),
    })),
    alsoBuilt: alsoBuilt.map((item) => ({
      title: item.title,
      description: item.description,
      links: item.links.map((link) => ({
        label: link.label,
        url: absoluteUrl(link.href),
      })),
    })),
    openSource: {
      repository: {
        name: yakRepo.name,
        url: yakRepo.url,
        site: yakRepo.site,
        description: yakRepo.description,
      },
      pullRequests: yakPullRequests.map((pullRequest) => ({
        number: pullRequest.number,
        title: pullRequest.title,
        status: pullRequest.status,
        opened: pullRequest.opened,
        url: pullRequest.url,
        ...(pullRequest.issue ? { issue: pullRequest.issue } : {}),
        summary: pullRequest.summary,
        change: pullRequest.change,
        stats: pullRequest.stats,
        focus: [...pullRequest.focus],
      })),
      statusVerifiedOn: prStatusVerifiedOn,
    },
    recognition: {
      featuredRecommendation: {
        quote: featuredRecommendation.quote,
        emphasis: featuredRecommendation.emphasis,
        supporting: featuredRecommendationSupporting,
        author: featuredRecommendation.author,
        role: featuredRecommendation.role,
        organization: featuredRecommendation.org,
        date: featuredRecommendation.date,
        source: featuredRecommendation.sourceLabel,
      },
      testimonials: portfolioTestimonials.map((testimonial) => ({
        quote: testimonial.quote,
        author: testimonial.author,
        role: testimonial.role,
        links: testimonial.links.map((link) => ({
          label: link.label,
          url: absoluteUrl(link.href),
          ...(link.external ? { external: true } : {}),
        })),
      })),
    },
    documents: documents.map((document) => ({
      id: document.id,
      title: document.title,
      description: document.description,
      file: absoluteUrl(document.fileHref),
      meta: document.fileMeta,
      facts: document.facts,
    })),
    faq: recruiterFaq.map((item) => ({
      question: item.question,
      answer: item.answer,
    })),
    pages: PRERENDER_ROUTES.map((route) => {
      const metadata = getPageMetadata(route);
      return {
        path: route,
        url: absoluteUrl(route),
        title: metadata.title,
        description: metadata.description,
        markdown: metadata.markdownPath ? absoluteUrl(metadata.markdownPath) : null,
        ogImage: metadata.image.src,
      };
    }),
  };
}

export function renderProfileJson(): string {
  return `${JSON.stringify(buildProfileData(), null, 2)}\n`;
}

export function renderLlmsTxt(): string {
  const caseStudyLines = PRERENDER_ROUTES.filter((route) => route !== '/').map((route) => {
    const metadata = getPageMetadata(route);
    const labelByRoute: Record<string, string> = {
      '/work/wenari': 'Wenari — a money tracker built solo',
      '/work/occibo': 'Occibo Studio — IndieKidz engineering case study',
      '/work/climatecraft': 'ClimateCraft — a Minecraft climate mod',
      '/open-source/yak': 'Yak pull requests — Rust and SWC',
    };
    const label = labelByRoute[route] ?? metadata.title;
    return `- ${mdLink(label, route)}: ${metadata.description}`;
  });

  const mirrorLines = renderMarkdownMirrors().map((mirror) => {
    const metadata = getPageMetadata(mirror.route);
    return `- ${mdLink(metadata.title, mirror.path)}`;
  });

  return [
    '# Merouane Belmokhtar — Full-Stack Product Engineer',
    '',
    '> Merouane Belmokhtar is a Full-Stack Product Engineer based in Blida, Algeria (UTC+1), open to remote roles and B2B contracts. He founded and built Wenari, a money tracker live on the web and Google Play, and builds production web, mobile and backend systems.',
    '',
    'This file is a concise, factual index of the live portfolio. Every page is prerendered static HTML and also available as Markdown for agents and assistants.',
    '',
    '## About Merouane',
    '',
    aboutBio,
    '',
    `- ${mdLink('About Merouane on the homepage', '/#about')}`,
    `- **Location:** ${profile.location.label} (${profile.location.utcOffset})`,
    `- **Availability:** ${profile.availability}`,
    `- **Core stack:** ${coreStack.join(', ')}`,
    '',
    '## Case studies',
    '',
    ...caseStudyLines,
    '',
    '## Machine-readable',
    '',
    `- ${mdLink('Profile JSON', AGENT_FILE_PATHS.profileJson)}: structured profile, experience, projects, skills, documents, links and FAQ.`,
    `- ${mdLink('Full portfolio text', AGENT_FILE_PATHS.llmsFull)}: complete Markdown mirror of every live page.`,
    `- ${mdLink('Atom feed', AGENT_FILE_PATHS.feed)}: case-study updates.`,
    `- ${mdLink('Sitemap', '/sitemap.xml')}: every indexable URL.`,
    `- ${mdLink('robots.txt', '/robots.txt')}: crawler policy; search and AI crawlers are explicitly allowed.`,
    '',
    '### Markdown mirrors',
    '',
    ...mirrorLines,
    '',
    '## Contact',
    '',
    `- **Email:** ${mdLink(profile.email, `mailto:${profile.email}`)}`,
    `- **Phone:** ${mdLink(profile.phone, profile.phoneHref)}`,
    `- **CV:** ${mdLink('Download CV (PDF)', profile.cvHref)}`,
    ...socials.map((social) => `- **${social.label}:** ${mdLink(social.handle, social.href)}`),
    '',
  ].join('\n');
}

export function renderLlmsFullTxt(): string {
  const mirrors = renderMarkdownMirrors();
  const header = [
    '# Merouane Belmokhtar — Full portfolio text',
    '',
    `> Complete Markdown mirror of every live page at ${SITE_URL}.`,
    '',
    `Last updated: ${ARTICLE_MODIFIED}. Agent index: ${mdLink('llms.txt', AGENT_FILE_PATHS.llms)}. Profile JSON: ${mdLink('profile.json', AGENT_FILE_PATHS.profileJson)}.`,
    '',
    '## Pages',
    '',
    ...mirrors.map((mirror) => `- ${mdLink(getPageMetadata(mirror.route).title, mirror.path)}`),
  ].join('\n');
  const body = mirrors.map((mirror) => mirror.content.trim()).join('\n\n---\n\n');
  return `${header}\n\n---\n\n${body}\n`;
}

export function renderAtomFeed(): string {
  const entries = PRERENDER_ROUTES.filter((route) => route !== '/')
    .map((route) => {
      const metadata = getPageMetadata(route);
      const entryTitle = metadata.title.replace(/ — Merouane Belmokhtar$/, '');
      const markdownLink = metadata.markdownPath
        ? `\n    <link rel="related" type="text/markdown" href="${xmlEscape(
            absoluteUrl(metadata.markdownPath),
          )}" />`
        : '';
      return [
        '  <entry>',
        `    <title>${xmlEscape(entryTitle)}</title>`,
        `    <id>${xmlEscape(absoluteUrl(route))}</id>`,
        `    <link rel="alternate" type="text/html" href="${xmlEscape(absoluteUrl(route))}" />${markdownLink}`,
        `    <published>${ARTICLE_PUBLISHED}T00:00:00Z</published>`,
        `    <updated>${ARTICLE_MODIFIED}T00:00:00Z</updated>`,
        `    <summary>${xmlEscape(metadata.description)}</summary>`,
        `    <author><name>${xmlEscape(profile.name)}</name><uri>${SITE_URL}/</uri></author>`,
        '  </entry>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="utf-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <title>${xmlEscape('Merouane Belmokhtar — Case studies')}</title>`,
    '  <subtitle>Case studies and engineering notes by Merouane Belmokhtar.</subtitle>',
    `  <id>${SITE_URL}${AGENT_FILE_PATHS.feed}</id>`,
    `  <link rel="self" type="application/atom+xml" href="${SITE_URL}${AGENT_FILE_PATHS.feed}" />`,
    `  <link rel="alternate" type="text/html" href="${SITE_URL}/" />`,
    `  <updated>${ARTICLE_MODIFIED}T00:00:00Z</updated>`,
    `  <author><name>${xmlEscape(profile.name)}</name><uri>${SITE_URL}/</uri></author>`,
    entries,
    '</feed>',
    '',
  ].join('\n');
}

export function renderAgentFiles(): AgentFile[] {
  return [
    { path: AGENT_FILE_PATHS.llms, content: renderLlmsTxt() },
    { path: AGENT_FILE_PATHS.llmsFull, content: renderLlmsFullTxt() },
    { path: AGENT_FILE_PATHS.profileJson, content: renderProfileJson() },
    { path: AGENT_FILE_PATHS.feed, content: renderAtomFeed() },
    ...renderMarkdownMirrors().map(({ path, content }) => ({ path, content })),
  ];
}
