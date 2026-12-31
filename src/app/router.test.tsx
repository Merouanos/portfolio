import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { aboutBio, recruiterFaq } from '../content/faq';
import { renderApp } from '../test/render';

function jsonLdNodes(): Array<Record<string, unknown>> {
  const script = document.getElementById('page-json-ld');
  const data = JSON.parse(script?.textContent ?? '{}') as {
    '@graph'?: Array<Record<string, unknown>>;
  };
  return data['@graph'] ?? [];
}

function jsonLdTypes(): string[] {
  return jsonLdNodes().map((node) => String(node['@type'] ?? ''));
}

describe('Application routing', () => {
  it('renders the recruiter-focused homepage, project evidence and metadata', async () => {
    renderApp(['/']);

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'I build full-stack products and keep them running.',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Based in Blida, Algeria \(UTC\+1\)/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Wenari, a money tracker I built on my own' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Making book exports much smaller' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'A Minecraft mod about climate change' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Fixes I’ve sent to Yak' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Also built' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'What people say' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'Work you can open' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 2, name: 'About' })).not.toBeInTheDocument();

    const wenariSection = document.querySelector<HTMLElement>('#wenari');
    expect(wenariSection).not.toBeNull();
    expect(within(wenariSection as HTMLElement).getByText(/One expense, from entry to ledger/)).toBeInTheDocument();
    expect(
      within(wenariSection as HTMLElement).getAllByRole('heading', { level: 4 }).map((heading) =>
        heading.textContent?.trim(),
      ),
    ).toEqual(['Enter', 'API', 'Review', 'Save']);
    expect(document.body.textContent).not.toMatch(/documented architecture|this workspace|12 testers/i);
    expect(
      screen.getByText('I recommend him without hesitation for future employment opportunities.'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('He combines creativity with execution and consistently delivers results.'),
    ).toBeInTheDocument();

    await waitFor(() =>
      expect(document.title).toBe('Merouane Belmokhtar — Full-Stack Product Engineer'),
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/',
    );
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(
      /builds full-stack products and keeps them running/i,
    );
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toMatch(
      /^index, follow, max-image-preview:large/,
    );
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'profile',
    );
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      'https://merouanos.com/',
    );
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      'https://merouanos.com/og-image.png',
    );
    expect(document.querySelector('meta[property="og:image:width"]')?.getAttribute('content')).toBe(
      '1200',
    );
    expect(document.querySelector('meta[property="og:image:height"]')?.getAttribute('content')).toBe(
      '630',
    );
    expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(
      'https://merouanos.com/og-image.png',
    );
    expect(document.querySelector('meta[name="twitter:image:alt"]')?.getAttribute('content')).toBeTruthy();
    expect(jsonLdTypes()).toEqual(expect.arrayContaining(['Person', 'WebSite', 'ProfilePage']));
    expect(jsonLdTypes()).toContain('FAQPage');

    const markdownAlternate = document.querySelector<HTMLLinkElement>(
      'link[rel="alternate"][type="text/markdown"]',
    );
    expect(markdownAlternate?.getAttribute('href')).toBe('https://merouanos.com/index.md');
    const atomAlternate = document.querySelector<HTMLLinkElement>(
      'link[rel="alternate"][type="application/atom+xml"]',
    );
    expect(atomAlternate?.getAttribute('href')).toBe('https://merouanos.com/feed.xml');
    expect(atomAlternate?.getAttribute('title')).toBe('Merouane Belmokhtar — Case studies');

    const person = jsonLdNodes().find((node) => node['@type'] === 'Person');
    expect(person?.['disambiguatingDescription']).toBe(aboutBio);
    expect(person?.['worksFor']).toEqual({ '@type': 'Organization', name: 'Project 2042' });
    expect(person?.['hasOccupation']).toEqual(
      expect.objectContaining({
        '@type': 'Occupation',
        name: 'Full-Stack Product Engineer',
        skills: expect.arrayContaining(['TypeScript', 'React Native', 'PostgreSQL']),
      }),
    );
    expect(person?.['seeks']).toEqual({
      '@type': 'Demand',
      name: 'Open to remote roles & B2B contracts',
    });

    expect(screen.getByRole('heading', { level: 2, name: 'About Merouane' })).toBeInTheDocument();
    expect(screen.getAllByText(aboutBio)).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 3, name: 'Recruiter FAQ' })).toBeInTheDocument();
    const faq = document.querySelector<HTMLElement>('#faq');
    expect(faq).not.toBeNull();
    expect(within(faq as HTMLElement).getByText('Who is Merouane Belmokhtar?')).toBeInTheDocument();
    for (const item of recruiterFaq) {
      expect(within(faq as HTMLElement).getByText(item.question)).toBeInTheDocument();
      expect(within(faq as HTMLElement).getByText(item.answer)).toBeInTheDocument();
    }
    const faqNode = jsonLdNodes().find((node) => node['@type'] === 'FAQPage');
    expect(
      (faqNode?.['mainEntity'] as Array<{ name: string }>).map((item) => item.name),
    ).toEqual(recruiterFaq.map((item) => item.question));

    expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'download',
      'Merouane-Belmokhtar-CV.pdf',
    );
    expect(screen.getByRole('link', { name: /View recommendation on LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
    );

    const outcomes = screen.getByRole('complementary', { name: 'Selected outcomes' });
    expect(
      within(outcomes)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href')),
    ).toEqual(['/work/wenari', '/work/occibo', '/work/climatecraft', '/open-source/yak']);

    expect(
      screen.getByRole('heading', { level: 2, name: 'Experience at a glance' }),
    ).toBeInTheDocument();
    const experienceSection = document.querySelector<HTMLElement>('#experience');
    expect(experienceSection).not.toBeNull();
    expect(
      within(experienceSection as HTMLElement).getByRole('heading', {
        level: 3,
        name: 'Founder & Solo Full-Stack Engineer',
      }),
    ).toBeInTheDocument();
    expect(
      within(experienceSection as HTMLElement).getByText(/Core stack:/),
    ).toBeInTheDocument();
    expect(
      within(experienceSection as HTMLElement).getByRole('link', { name: /CV \(PDF\)/ }),
    ).toHaveAttribute('href', '/documents/Merouane-Belmokhtar-CV.pdf');

    expect(
      screen.getByText('Founder & solo full-stack engineer · Sep 2026 — present'),
    ).toBeInTheDocument();

    const contact = document.querySelector<HTMLElement>('#contact');
    expect(contact).not.toBeNull();
    const profiles = within(contact as HTMLElement).getByRole('navigation', {
      name: 'Profiles',
    });
    expect(within(profiles).getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/Merouanos',
    );
    expect(within(profiles).getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
    );
    expect(within(profiles).getByRole('link', { name: /Upwork/ })).toHaveAttribute(
      'href',
      'https://www.upwork.com/freelancers/~0104a785fd2787fce5',
    );
    expect(within(contact as HTMLElement).getByRole('link', { name: 'Email me' })).toHaveAttribute(
      'href',
      'mailto:jessemerouane@gmail.com',
    );
    expect(
      within(contact as HTMLElement).getByRole('button', { name: 'Copy email address' }),
    ).toBeInTheDocument();
    expect(
      within(contact as HTMLElement).getByRole('link', { name: 'Call +213 562 745 735' }),
    ).toHaveAttribute('href', 'tel:+213562745735');
    expect(
      within(contact as HTMLElement).getByRole('link', { name: 'Download CV (PDF)' }),
    ).toHaveAttribute('href', '/documents/Merouane-Belmokhtar-CV.pdf');
    const siteFooter = screen.getByRole('contentinfo');
    expect(
      within(siteFooter).getByRole('link', { name: 'Call +213 562 745 735' }),
    ).toHaveAttribute('href', 'tel:+213562745735');

    for (const stepNumber of ['01', '02', '03', '04']) {
      const image = document.querySelector(`[data-trace-step="${stepNumber}"] img`);
      expect(image, `trace step ${stepNumber} image`).not.toBeNull();
      expect(image?.getAttribute('src')).toMatch(/^\/images\/wenari-screen-\d+\.webp$/);
      expect(image?.getAttribute('alt')?.length).toBeGreaterThan(10);
    }
    const traceSources = Array.from(document.querySelectorAll('[data-trace-step] img')).map(
      (image) => image.getAttribute('src'),
    );
    expect(new Set(traceSources).size).toBe(4);
  });

  it('navigates into a case study and returns with browser-style history', async () => {
    const user = userEvent.setup();
    const { router } = renderApp(['/']);

    await screen.findByRole('heading', {
      level: 1,
      name: 'I build full-stack products and keep them running.',
    });

    await user.click(screen.getByRole('link', { name: 'Wenari case study' }));

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Wenari, a money tracker I built on my own',
      }),
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(document.title).toBe('Wenari — a money tracker built solo — Merouane Belmokhtar'),
    );
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/work/wenari',
    );
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'article',
    );
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      'https://merouanos.com/og/wenari.png',
    );
    expect(jsonLdTypes()).toContain('SoftwareApplication');
    await waitFor(() =>
      expect(
        document
          .querySelector('link[rel="alternate"][type="text/markdown"]')
          ?.getAttribute('href'),
      ).toBe('https://merouanos.com/work/wenari.md'),
    );
    expect(
      document
        .querySelector('link[rel="alternate"][type="application/atom+xml"]')
        ?.getAttribute('href'),
    ).toBe('https://merouanos.com/feed.xml');

    await act(async () => {
      await router.navigate(-1);
    });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'I build full-stack products and keep them running.',
      }),
    ).toBeInTheDocument();
    expect(document.title).toBe('Merouane Belmokhtar — Full-Stack Product Engineer');
    expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
      'profile',
    );
    expect(jsonLdTypes()).toContain('ProfilePage');
    await waitFor(() =>
      expect(
        document
          .querySelector('link[rel="alternate"][type="text/markdown"]')
          ?.getAttribute('href'),
      ).toBe('https://merouanos.com/index.md'),
    );
  });

  it.each([
    [
      '/work/wenari',
      'Wenari, a money tracker I built on my own',
      'Wenari — a money tracker built solo — Merouane Belmokhtar',
      '/og/wenari.png',
      'SoftwareApplication',
    ],
    [
      '/work/occibo',
      'Making book exports much smaller',
      'Occibo — smaller book export archives — Merouane Belmokhtar',
      '/og/occibo.png',
      'Article',
    ],
    [
      '/work/climatecraft',
      'A Minecraft mod about climate change',
      'ClimateCraft — a Minecraft climate mod — Merouane Belmokhtar',
      '/og/climatecraft.png',
      'SoftwareApplication',
    ],
    [
      '/open-source/yak',
      'Fixes I’ve sent to Yak',
      'Yak pull requests — Rust and SWC — Merouane Belmokhtar',
      '/og/yak.png',
      'TechArticle',
    ],
  ])(
    'renders %s directly with route-specific content, metadata and structured data',
    async (path, heading, title, ogImage, schemaType) => {
      renderApp([path]);

      expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
      await waitFor(() => expect(document.title).toBe(title));
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://merouanos.com${path}`,
      );
      expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy();
      expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toMatch(
        /^index, follow/,
      );
      expect(document.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
        'article',
      );
      expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
        `https://merouanos.com${ogImage}`,
      );
      expect(document.querySelector('meta[property="og:image:width"]')?.getAttribute('content')).toBe(
        '1200',
      );
      expect(document.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(
        `https://merouanos.com${ogImage}`,
      );
      expect(
        document
          .querySelector('link[rel="alternate"][type="text/markdown"]')
          ?.getAttribute('href'),
      ).toBe(`https://merouanos.com${path}.md`);
      expect(
        document
          .querySelector('link[rel="alternate"][type="application/atom+xml"]')
          ?.getAttribute('href'),
      ).toBe('https://merouanos.com/feed.xml');
      await waitFor(() => {
        expect(jsonLdTypes()).toEqual(
          expect.arrayContaining(['Person', 'WebSite', 'BreadcrumbList', schemaType]),
        );
      });
    },
  );

  it.each([
    [
      '/work/wenari',
      'Wenari, a money tracker I built on my own',
      '/work/occibo',
      'Making book exports much smaller',
    ],
    [
      '/work/occibo',
      'Making book exports much smaller',
      '/work/climatecraft',
      'A Minecraft mod about climate change',
    ],
    [
      '/work/climatecraft',
      'A Minecraft mod about climate change',
      '/open-source/yak',
      'Fixes I’ve sent to Yak',
    ],
    [
      '/open-source/yak',
      'Fixes I’ve sent to Yak',
      '/work/wenari',
      'Wenari, a money tracker I built on my own',
    ],
  ])(
    'frames %s with metrics, clean proof links, next-case navigation and a contact CTA',
    async (path, heading, nextPath, nextTitle) => {
      renderApp([path]);

      expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();

      const metrics = document.querySelector('dl[aria-label$="at a glance"]');
      expect(metrics).not.toBeNull();
      expect(metrics?.children.length).toBeGreaterThan(0);

      const proof = screen.getByRole('navigation', { name: /proof links/i });
      const proofLinks = within(proof).getAllByRole('link');
      expect(proofLinks.length).toBeGreaterThan(0);
      expect(proofLinks.map((link) => link.getAttribute('href'))).not.toContain(path);
      expect(document.querySelector(`a[href="${path}"]`)).toBeNull();

      const next = within(screen.getByRole('navigation', { name: 'Next case study' })).getByRole(
        'link',
      );
      expect(next).toHaveAttribute('href', nextPath);
      expect(next).toHaveTextContent(nextTitle);

      expect(
        screen.getByRole('heading', { level: 2, name: 'Want to work together?' }),
      ).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute(
        'href',
        'mailto:jessemerouane@gmail.com',
      );

      const main = document.querySelector('main');
      expect(main).not.toBeNull();
      expect(
        within(main as HTMLElement).getByRole('button', { name: 'Copy email address' }),
      ).toBeInTheDocument();
      expect(
        within(main as HTMLElement).getByRole('link', { name: 'Call +213 562 745 735' }),
      ).toHaveAttribute('href', 'tel:+213562745735');
      expect(
        within(main as HTMLElement).getByRole('link', { name: 'Download CV (PDF)' }),
      ).toHaveAttribute('href', '/documents/Merouane-Belmokhtar-CV.pdf');
      const profiles = within(main as HTMLElement).getByRole('navigation', { name: 'Profiles' });
      expect(within(profiles).getByRole('link', { name: /GitHub/ })).toHaveAttribute(
        'href',
        'https://github.com/Merouanos',
      );
    },
  );

  it('renders Wenari architecture, decisions, screens and lessons', async () => {
    renderApp(['/work/wenari']);

    await screen.findByRole('heading', {
      level: 1,
      name: 'Wenari, a money tracker I built on my own',
    });
    expect(
      screen.getByRole('heading', { level: 2, name: 'How the pieces fit together' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Key decisions and trade-offs' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Inside the app' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('group', { name: 'Wenari product screens' })).getAllByRole('img'),
    ).toHaveLength(4);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Stack and lessons from shipping' }),
    ).toBeInTheDocument();
  });

  it('renders Occibo flows, size comparison, signed quote and document proof', async () => {
    renderApp(['/work/occibo']);

    await screen.findByRole('heading', { level: 1, name: 'Making book exports much smaller' });
    expect(
      screen.getByRole('heading', { level: 2, name: 'Asset exports: smaller archives' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('list', { name: 'Asset export compression flow' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Safer book deletion' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Safe book deletion flow' })).toBeInTheDocument();
    expect(document.querySelector('#occibo-comparison')).not.toBeNull();
    expect(
      screen.getByText(/I recommend him without hesitation for future employment opportunities\./),
    ).toBeInTheDocument();

    const proof = screen.getByRole('navigation', { name: /proof links/i });
    expect(within(proof).getByRole('link', { name: /Recommendation letter \(PDF\)/ })).toHaveAttribute(
      'href',
      '/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
    );
    expect(within(proof).getByRole('link', { name: /Internship certificate \(PDF\)/ })).toHaveAttribute(
      'href',
      '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
    );
  });

  it('renders ClimateCraft outcomes, CO₂ loop, world effects and stack', async () => {
    renderApp(['/work/climatecraft']);

    await screen.findByRole('heading', {
      level: 1,
      name: 'A Minecraft mod about climate change',
    });
    expect(
      screen.getByRole('heading', { level: 2, name: 'How CO₂ drives the game world' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'ClimateCraft CO₂ loop' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'What changes in the world' }),
    ).toBeInTheDocument();
    for (const effect of ['Canopy mechanic', 'Sea-level rise', 'The Hunter']) {
      expect(screen.getByRole('heading', { level: 3, name: effect })).toBeInTheDocument();
    }
    expect(
      screen.getByRole('list', { name: 'ClimateCraft stack' }),
    ).toBeInTheDocument();
  });

  it('renders Yak code samples, issue links and the repository proof link', async () => {
    renderApp(['/open-source/yak']);

    await screen.findByRole('heading', { level: 1, name: 'Fixes I’ve sent to Yak' });
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Preserve default className for falsy CSS conditions/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Detect dynamic CSS selectors/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Issue #834/ })).toHaveAttribute(
      'href',
      'https://github.com/galaxuslabs/yak/issues/834',
    );
    expect(screen.getByRole('link', { name: /Issue #849/ })).toHaveAttribute(
      'href',
      'https://github.com/galaxuslabs/yak/issues/849',
    );
    const proof = screen.getByRole('navigation', { name: /proof links/i });
    expect(within(proof).getByRole('link', { name: /Yak repository/ })).toHaveAttribute(
      'href',
      'https://github.com/galaxuslabs/yak',
    );
  });

  it('links each case study to the next project in the portfolio', async () => {
    const user = userEvent.setup();
    renderApp(['/work/wenari']);

    await screen.findByRole('heading', {
      level: 1,
      name: 'Wenari, a money tracker I built on my own',
    });
    await user.click(
      within(screen.getByRole('navigation', { name: 'Next case study' })).getByRole('link'),
    );
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Making book exports much smaller' }),
    ).toBeInTheDocument();
  });

  it('shows the 404 page with noindex metadata for unknown routes', async () => {
    renderApp(['/this-page-does-not-exist']);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'This page is not here.' }),
    ).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe('Page not found — Merouane Belmokhtar'));
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
    expect(document.getElementById('page-json-ld')).toBeNull();
    expect(
      document.querySelector('link[rel="alternate"][type="text/markdown"]'),
    ).toBeNull();
    expect(
      document.querySelector('link[rel="alternate"][type="application/atom+xml"]'),
    ).toBeNull();
    expect(screen.getByRole('link', { name: 'Back to the homepage' })).toHaveAttribute(
      'href',
      '/',
    );
  });
});
