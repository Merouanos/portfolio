import { expect, test } from '@playwright/test';

const projectRoutes = [
  '/work/wenari',
  '/work/occibo',
  '/work/climatecraft',
  '/open-source/yak',
];

test.describe('Portfolio content and navigation', () => {
  test('shows every project with concise copy, an image and proof links', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page).toHaveTitle('Merouane Belmokhtar — Full-Stack Product Engineer');
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'I build full-stack products and keep them running.',
      }),
    ).toBeVisible();
    await expect(page.getByText(/Based in Blida, Algeria \(UTC\+1\)/)).toBeVisible();

    for (const id of ['wenari', 'occibo', 'climatecraft', 'yak']) {
      const section = page.locator(`#${id}`);
      await expect(section).toBeAttached();
      await expect(section.locator('img').first()).toBeVisible();
      expect(await section.locator('.bullets li').count(), `${id} bullet count`).toBeLessThanOrEqual(
        3,
      );
      expect(await section.locator('nav a').count(), `${id} proof links`).toBeGreaterThan(0);
    }

    await expect(page.getByText(/export archives fell from about 860 MB to about 150 MB/i)).toBeVisible();
    await expect(page.locator('#climatecraft')).toContainText(/400\+ organic downloads/);
    await expect(page.locator('#climatecraft')).toContainText(
      'I’m now a Software and Systems Engineer at Project 2042.',
    );
    await expect(page.locator('#yak')).toContainText('PR #871 and #872 are open');
    await expect(page.getByRole('heading', { level: 2, name: 'Also built' })).toBeVisible();
    await expect(page.getByText('AetherWatch')).toBeVisible();
    await expect(page.getByText('US client landing page')).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: 'What people say' })).toBeVisible();
    await expect(
      page.getByText('I recommend him without hesitation for future employment opportunities.'),
    ).toBeVisible();
    await expect(
      page.getByText('He combines creativity with execution and consistently delivers results.'),
    ).toBeVisible();
    await expect(page.getByText(/12 testers/i)).toHaveCount(0);
    await expect(page.getByText('Work you can open', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 2, name: 'About', exact: true })).toHaveCount(0);

    await expect(page.getByRole('heading', { level: 2, name: 'About Merouane' })).toBeVisible();
    const about = page.locator('#about');
    await expect(about).toContainText('Merouane Belmokhtar is a Full-Stack Product Engineer');
    await expect(about).toContainText('open to remote roles and B2B contracts');
    const faq = page.locator('#faq');
    await expect(faq.getByRole('heading', { level: 3, name: 'Recruiter FAQ' })).toBeVisible();
    await expect(faq).toContainText('Who is Merouane Belmokhtar?');
    await expect(faq).toContainText('Is Merouane Belmokhtar available for remote work?');

    const primaryNav = page.getByRole('navigation', { name: 'Primary' });
    await expect(primaryNav.getByRole('link', { name: /GitHub/ })).toBeVisible();
    await expect(primaryNav.getByRole('link', { name: /LinkedIn/ })).toBeVisible();

    const outcomes = page.getByRole('complementary', { name: 'Selected outcomes' });
    await expect(outcomes.getByRole('link')).toHaveCount(4);
    await expect(
      outcomes.getByRole('link', { name: /ClimateCraft.*400\+ organic downloads/ }),
    ).toHaveAttribute('href', '/work/climatecraft');

    await expect(page.getByRole('heading', { level: 2, name: 'Experience at a glance' })).toBeVisible();
    const experience = page.locator('#experience');
    await expect(experience).toContainText('Software and Systems Engineer');
    await expect(experience).toContainText('Full-Stack Developer Intern');
    await expect(experience).toContainText('Core stack:');
    await expect(experience.getByRole('link', { name: /CV \(PDF\)/ })).toHaveAttribute(
      'href',
      '/documents/Merouane-Belmokhtar-CV.pdf',
    );

    await expect(page.locator('#wenari')).toContainText('Founder & solo full-stack engineer');
    const contactProfiles = page
      .locator('#contact')
      .getByRole('navigation', { name: 'Profiles' });
    await expect(contactProfiles.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
      'href',
      'https://github.com/Merouanos',
    );
    await expect(contactProfiles.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
    );
    await expect(contactProfiles.getByRole('link', { name: /Upwork/ })).toHaveAttribute(
      'href',
      'https://www.upwork.com/freelancers/~0104a785fd2787fce5',
    );
    await expect(page.getByRole('link', { name: /View recommendation on LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
    );

    await expect(page.locator('#wenari [data-trace-step]')).toHaveCount(4);
    await expect(page.locator('#wenari [data-trace-step="02"] h4')).toHaveText('API');
    for (const step of ['01', '02', '03', '04']) {
      const image = page.locator(`#wenari [data-trace-step="${step}"] img`);
      await expect(image, `trace step ${step} image`).toBeVisible();
      await expect(image).toHaveAttribute('src', /^\/images\/wenari-screen-\d+\.webp$/);
      expect((await image.getAttribute('alt'))?.length, `trace step ${step} alt`).toBeGreaterThan(
        20,
      );
    }
    const traceSources = await page
      .locator('#wenari [data-trace-step] img')
      .evaluateAll((images) => images.map((image) => image.getAttribute('src')));
    expect(new Set(traceSources).size).toBe(4);

    const contact = page.locator('#contact');
    await expect(contact.getByRole('link', { name: 'Email me' })).toHaveAttribute(
      'href',
      'mailto:jessemerouane@gmail.com',
    );
    await expect(contact.getByRole('button', { name: 'Copy email address' })).toBeVisible();
    await expect(contact.getByRole('link', { name: 'Call +213 562 745 735' })).toHaveAttribute(
      'href',
      'tel:+213562745735',
    );
    await expect(contact.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute(
      'href',
      '/documents/Merouane-Belmokhtar-CV.pdf',
    );
    await expect(
      page.locator('footer').getByRole('link', { name: 'Call +213 562 745 735' }),
    ).toHaveAttribute('href', 'tel:+213562745735');
    expect(errors).toEqual([]);
  });

  test('prerendered head metadata and structured data match client navigation on every route', async ({
    browser,
    page,
  }) => {
    const routes = [
      {
        path: '/',
        markdownPath: '/index.md',
        title: 'Merouane Belmokhtar — Full-Stack Product Engineer',
        type: 'profile',
        image: 'https://merouanos.com/og-image.png',
        schema: ['Person', 'WebSite', 'ProfilePage', 'FAQPage'],
      },
      {
        path: '/work/wenari',
        markdownPath: '/work/wenari.md',
        title: 'Wenari — a money tracker built solo — Merouane Belmokhtar',
        type: 'article',
        image: 'https://merouanos.com/og/wenari.png',
        schema: ['Person', 'WebSite', 'SoftwareApplication', 'Article', 'BreadcrumbList'],
      },
      {
        path: '/work/occibo',
        markdownPath: '/work/occibo.md',
        title: 'Occibo — smaller book export archives — Merouane Belmokhtar',
        type: 'article',
        image: 'https://merouanos.com/og/occibo.png',
        schema: ['Person', 'WebSite', 'Article', 'BreadcrumbList'],
      },
      {
        path: '/work/climatecraft',
        markdownPath: '/work/climatecraft.md',
        title: 'ClimateCraft — a Minecraft climate mod — Merouane Belmokhtar',
        type: 'article',
        image: 'https://merouanos.com/og/climatecraft.png',
        schema: ['Person', 'WebSite', 'SoftwareApplication', 'Article', 'BreadcrumbList'],
      },
      {
        path: '/open-source/yak',
        markdownPath: '/open-source/yak.md',
        title: 'Yak pull requests — Rust and SWC — Merouane Belmokhtar',
        type: 'article',
        image: 'https://merouanos.com/og/yak.png',
        schema: ['Person', 'WebSite', 'SoftwareSourceCode', 'TechArticle', 'BreadcrumbList'],
      },
    ];

    const readHead = () => {
      const meta = (attribute: 'name' | 'property', key: string) =>
        document.head.querySelector(`meta[${attribute}="${key}"]`)?.getAttribute('content') ?? null;
      const alternate = (type: string) => {
        const link = document.head.querySelector(`link[rel="alternate"][type="${type}"]`);
        return link
          ? {
              href: link.getAttribute('href'),
              title: link.getAttribute('title'),
            }
          : null;
      };
      const rawJsonLd = document.getElementById('page-json-ld')?.textContent ?? null;
      return {
        title: document.title,
        description: meta('name', 'description'),
        robots: meta('name', 'robots'),
        author: meta('name', 'author'),
        canonical: document
          .querySelector('link[rel="canonical"]')
          ?.getAttribute('href') ?? null,
        markdownAlternate: alternate('text/markdown'),
        atomAlternate: alternate('application/atom+xml'),
        ogType: meta('property', 'og:type'),
        ogSiteName: meta('property', 'og:site_name'),
        ogLocale: meta('property', 'og:locale'),
        ogUrl: meta('property', 'og:url'),
        ogTitle: meta('property', 'og:title'),
        ogDescription: meta('property', 'og:description'),
        ogImage: meta('property', 'og:image'),
        ogImageWidth: meta('property', 'og:image:width'),
        ogImageHeight: meta('property', 'og:image:height'),
        ogImageAlt: meta('property', 'og:image:alt'),
        twitterCard: meta('name', 'twitter:card'),
        twitterTitle: meta('name', 'twitter:title'),
        twitterDescription: meta('name', 'twitter:description'),
        twitterImage: meta('name', 'twitter:image'),
        twitterImageAlt: meta('name', 'twitter:image:alt'),
        jsonLd: rawJsonLd ? JSON.parse(rawJsonLd) : null,
      };
    };

    const staticContext = await browser.newContext({ javaScriptEnabled: false });
    const staticPage = await staticContext.newPage();

    try {
      for (const route of routes) {
        await staticPage.goto(route.path);
        const staticHead = await staticPage.evaluate(readHead);
        await page.goto(route.path);
        await page.waitForLoadState('networkidle');
        const clientHead = await page.evaluate(readHead);

        expect(clientHead, `${route.path} prerendered vs client head`).toEqual(staticHead);
        expect(staticHead.title).toBe(route.title);
        expect(staticHead.canonical).toBe(`https://merouanos.com${route.path}`);
        expect(staticHead.markdownAlternate).toEqual({
          href: `https://merouanos.com${route.markdownPath}`,
          title: null,
        });
        expect(staticHead.atomAlternate).toEqual({
          href: 'https://merouanos.com/feed.xml',
          title: 'Merouane Belmokhtar — Case studies',
        });
        expect(staticHead.robots).toContain('index, follow');
        expect(staticHead.ogType).toBe(route.type);
        expect(staticHead.ogImage).toBe(route.image);
        expect(staticHead.ogImageWidth).toBe('1200');
        expect(staticHead.ogImageHeight).toBe('630');
        expect(staticHead.ogImageAlt?.length).toBeGreaterThan(20);
        expect(staticHead.twitterImage).toBe(route.image);
        expect(staticHead.twitterImageAlt).toBe(staticHead.ogImageAlt);
        expect(staticHead.description?.length).toBeGreaterThan(50);

        const graph = (staticHead.jsonLd as { '@graph': Array<{ '@type': string }> })['@graph'];
        expect(graph.map((node) => node['@type'])).toEqual(route.schema);
      }

      await staticPage.goto('/404.html');
      const staticNotFoundHead = await staticPage.evaluate(readHead);
      await page.goto('/404.html');
      await page.waitForLoadState('networkidle');
      const clientNotFoundHead = await page.evaluate(readHead);
      expect(clientNotFoundHead).toEqual(staticNotFoundHead);
      expect(staticNotFoundHead.title).toBe('Page not found — Merouane Belmokhtar');
      expect(staticNotFoundHead.robots).toBe('noindex, follow');
      expect(staticNotFoundHead.markdownAlternate).toBeNull();
      expect(staticNotFoundHead.atomAlternate).toBeNull();
      expect(staticNotFoundHead.jsonLd).toBeNull();
    } finally {
      await staticContext.close();
    }
  });

  test('publishes agent-readable files, crawler policy and an IndexNow key', async ({
    request,
  }) => {
    const llmsResponse = await request.get('/llms.txt');
    expect(llmsResponse.status()).toBe(200);
    expect(llmsResponse.headers()['content-type']).toContain('text/plain');
    const llms = await llmsResponse.text();
    expect(llms).toContain('# Merouane Belmokhtar — Full-Stack Product Engineer');
    expect(llms).toContain('## About Merouane');
    expect(llms).toContain('https://merouanos.com/llms-full.txt');
    expect(llms).toContain('https://merouanos.com/profile.json');
    expect(llms).toContain('https://merouanos.com/feed.xml');
    expect(llms).toContain('https://merouanos.com/work/wenari.md');

    const llmsFullResponse = await request.get('/llms-full.txt');
    expect(llmsFullResponse.status()).toBe(200);
    const llmsFull = await llmsFullResponse.text();
    expect(llmsFull).toContain('# Merouane Belmokhtar — Full portfolio text');
    expect(llmsFull).toContain('## Inside the app');
    expect(llmsFull).toContain('## Asset exports: smaller archives');

    const profileResponse = await request.get('/profile.json');
    expect(profileResponse.status()).toBe(200);
    expect(profileResponse.headers()['content-type']).toContain('application/json');
    const profileData = (await profileResponse.json()) as {
      name: string;
      contact: { email: string; phone: string };
      projects: Array<{ id: string }>;
      faq: Array<{ question: string }>;
    };
    expect(profileData.name).toBe('Merouane Belmokhtar');
    expect(profileData.contact.email).toBe('jessemerouane@gmail.com');
    expect(profileData.contact.phone).toBe('+213 562 745 735');
    expect(profileData.projects.map((project) => project.id)).toEqual([
      'wenari',
      'occibo',
      'climatecraft',
      'yak',
    ]);
    expect(profileData.faq.length).toBeGreaterThan(0);

    const feedResponse = await request.get('/feed.xml');
    expect(feedResponse.status()).toBe(200);
    expect(feedResponse.headers()['content-type']).toContain('xml');
    const feed = await feedResponse.text();
    expect(feed).toContain('<feed xmlns="http://www.w3.org/2005/Atom">');
    expect(feed).toContain('<id>https://merouanos.com/work/wenari</id>');
    expect(feed).toContain('type="text/markdown"');

    const mirrors: Array<[string, string]> = [
      ['/index.md', 'https://merouanos.com/'],
      ['/work/wenari.md', 'https://merouanos.com/work/wenari'],
      ['/work/occibo.md', 'https://merouanos.com/work/occibo'],
      ['/work/climatecraft.md', 'https://merouanos.com/work/climatecraft'],
      ['/open-source/yak.md', 'https://merouanos.com/open-source/yak'],
    ];
    for (const [mirrorPath, canonical] of mirrors) {
      const response = await request.get(mirrorPath);
      expect(response.status(), mirrorPath).toBe(200);
      expect(response.headers()['content-type'], mirrorPath).toContain('text/markdown');
      const markdown = await response.text();
      expect(markdown, mirrorPath).toContain(`canonical: "${canonical}"`);
      expect(markdown, mirrorPath).toContain('## Contact');
    }

    const robotsResponse = await request.get('/robots.txt');
    expect(robotsResponse.status()).toBe(200);
    const robots = await robotsResponse.text();
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    for (const crawler of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'CCBot']) {
      expect(robots, crawler).toContain(`User-agent: ${crawler}`);
    }
    expect(robots).not.toMatch(/^Disallow:/m);
    expect(robots).toContain('Sitemap: https://merouanos.com/sitemap.xml');

    const key = '459f1e99a70a611c0001d5f578c66b75';
    const keyResponse = await request.get(`/${key}.txt`);
    expect(keyResponse.status()).toBe(200);
    expect((await keyResponse.text()).trim()).toBe(key);
  });

  test('navigates to project routes and keeps route metadata in sync', async ({ page }) => {
    await page.goto('/#work');
    await page.getByRole('link', { name: 'Wenari case study' }).click();
    await expect(page).toHaveURL(/\/work\/wenari$/);
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Wenari, a money tracker I built on my own',
      }),
    ).toBeVisible();
    await expect(page).toHaveTitle('Wenari — a money tracker built solo — Merouane Belmokhtar');

    await page.goBack();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator('#work')).toBeVisible();

    for (const route of projectRoutes) {
      const response = await page.goto(route);
      expect(response?.status(), route).toBe(200);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://merouanos.com${route}`,
      );
    }
  });

  test('case studies show metrics, clean proof links, next-case navigation and a contact CTA', async ({
    page,
  }) => {
    const caseStudies = [
      { path: '/work/wenari', next: '/work/occibo', proofLabel: 'Open the web app' },
      {
        path: '/work/occibo',
        next: '/work/climatecraft',
        proofLabel: 'Recommendation letter',
      },
      {
        path: '/work/climatecraft',
        next: '/open-source/yak',
        proofLabel: 'ClimateCraft source',
      },
      { path: '/open-source/yak', next: '/work/wenari', proofLabel: 'Yak repository' },
    ];

    for (const item of caseStudies) {
      await page.goto(item.path);
      await expect(page.locator('main h1')).toBeVisible();

      const metrics = page.locator('dl[aria-label$="at a glance"]');
      await expect(metrics).toBeVisible();
      expect(await metrics.locator('> div').count(), `${item.path} metrics`).toBeGreaterThan(0);

      const proof = page.getByRole('navigation', { name: /proof links/i });
      await expect(proof).toBeVisible();
      const proofHrefs = await proof
        .locator('a')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(proofHrefs.length, `${item.path} proof links`).toBeGreaterThan(0);
      expect(proofHrefs, `${item.path} proof links`).not.toContain(item.path);
      await expect(proof.getByRole('link', { name: new RegExp(item.proofLabel) })).toBeVisible();
      expect(await page.locator(`a[href="${item.path}"]`).count(), `${item.path} self links`).toBe(0);

      const next = page.getByRole('navigation', { name: 'Next case study' });
      await expect(next.locator('a')).toHaveAttribute('href', item.next);
      const main = page.locator('main');
      await expect(main.getByRole('link', { name: 'Email me', exact: true })).toHaveAttribute(
        'href',
        'mailto:jessemerouane@gmail.com',
      );
      await expect(main.getByRole('button', { name: 'Copy email address' })).toBeVisible();
      await expect(main.getByRole('link', { name: 'Call +213 562 745 735' })).toHaveAttribute(
        'href',
        'tel:+213562745735',
      );
      await expect(main.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute(
        'href',
        '/documents/Merouane-Belmokhtar-CV.pdf',
      );
      const profiles = main.getByRole('navigation', { name: 'Profiles' });
      await expect(profiles.getByRole('link', { name: /GitHub/ })).toHaveAttribute(
        'href',
        'https://github.com/Merouanos',
      );
    }
  });

  test('next-case navigation moves through the work in order', async ({ page }) => {
    await page.goto('/work/wenari');
    await page.getByRole('navigation', { name: 'Next case study' }).getByRole('link').click();
    await expect(page).toHaveURL(/\/work\/occibo$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Making book exports much smaller' }),
    ).toBeVisible();
  });

  test('work links scroll to the work section and back-to-top returns to the top', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator('#wenari-title')).toBeInViewport();

    await page.goto('/work/climatecraft');
    await page.getByRole('link', { name: '← Work' }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator('#wenari-title')).toBeInViewport();

    await page.goto('/work/occibo');
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator('#wenari-title')).toBeInViewport();

    await page.getByRole('link', { name: 'Back to top' }).click();
    await expect(page).toHaveURL(/\/#top$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);

    await page.goto('/work/wenari');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByRole('link', { name: 'Back to top' }).click();
    await expect(page).toHaveURL(/\/work\/wenari#top$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);

    await page.getByRole('link', { name: 'Merouane Belmokhtar, home' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(2);
  });

  test('not-found page links reach the intended homepage sections', async ({ page }) => {
    await page.goto('/not-a-real-page');
    await page.getByRole('link', { name: 'See my work' }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.locator('#wenari-title')).toBeInViewport();

    await page.goto('/not-a-real-page');
    await page.getByRole('link', { name: 'Email me', exact: true }).click();
    await expect(page).toHaveURL(/\/#contact$/);
    await expect(page.locator('#contact')).toBeInViewport();
  });

  test('local links resolve to real pages and documents', async ({ page, request }) => {
    const routes = ['/', ...projectRoutes];
    for (const route of routes) {
      await page.goto(route);
      const paths = await page.locator('a[href^="/"]').evaluateAll((anchors) => {
        return Array.from(
          new Set(
            anchors.map((anchor) => {
              const url = new URL((anchor as HTMLAnchorElement).href);
              return `${url.pathname}${url.search}`;
            }),
          ),
        );
      });

      for (const path of paths) {
        const response = await request.get(path);
        expect(response.status(), `${route}: ${path} returned ${response.status()}`).toBe(200);
      }
    }
  });

  test('unknown client routes show the designed not-found page', async ({ page }) => {
    await page.goto('/not-a-real-page');
    await expect(page.getByRole('heading', { level: 1, name: 'This page is not here.' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await page.getByRole('link', { name: 'Back to the homepage' }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe('Keyboard and contact', () => {
  test('supports keyboard navigation and copies email feedback accessibly', async ({
    page,
  }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');

    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();

    const caseStudyLink = page.getByRole('link', { name: 'Wenari case study' });
    await caseStudyLink.focus();
    await expect(caseStudyLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/work\/wenari$/);
    await page.goBack();

    const copyButton = page.getByRole('button', { name: 'Copy email address' });
    await copyButton.click();
    await expect(page.getByRole('status')).toHaveText('Copied');
    await expect(page.getByRole('link', { name: 'jessemerouane@gmail.com' }).first()).toHaveAttribute(
      'href',
      'mailto:jessemerouane@gmail.com',
    );
  });
});

test.describe('Motion preferences', () => {
  test('keeps rendered transitions below 300ms on every route', async ({ page }) => {
    for (const route of ['/', ...projectRoutes]) {
      await page.goto(route);
      const durations = await page.locator('body *').evaluateAll((elements) =>
        elements.flatMap((element) =>
          getComputedStyle(element)
            .transitionDuration.split(',')
            .map((duration) => {
              const value = Number.parseFloat(duration);
              return duration.trim().endsWith('ms') ? value : value * 1000;
            }),
        ),
      );
      expect(Math.max(...durations), route).toBeLessThan(300);
    }
  });

  test('highlights trace steps and shrinks the Occibo comparison once', async ({ page }) => {
    await page.goto('/');
    const firstStep = page.locator('#wenari [data-trace-step="01"]');
    await firstStep.scrollIntoViewIfNeeded();
    await expect(firstStep).toHaveAttribute('data-highlighted', 'true');

    const comparison = page.locator('#occibo-comparison');
    await comparison.scrollIntoViewIfNeeded();
    await expect(comparison).toHaveAttribute('data-animation-complete', 'true');
    await page.locator('#wenari').scrollIntoViewIfNeeded();
    await comparison.scrollIntoViewIfNeeded();
    await expect(comparison).toHaveAttribute('data-animation-complete', 'true');
  });

  test('keeps both scroll effects static when reduced motion is requested', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const firstStep = page.locator('#wenari [data-trace-step="01"]');
    await firstStep.scrollIntoViewIfNeeded();
    await expect(firstStep).not.toHaveAttribute('data-highlighted', 'true');

    const comparison = page.locator('#occibo-comparison');
    await comparison.scrollIntoViewIfNeeded();
    await expect(comparison).not.toHaveAttribute('data-animation-ready', 'true');
    const afterFill = await comparison.locator('[data-size-fill="after"]').evaluate((element) => ({
      width: element.getBoundingClientRect().width,
      transitionProperty: getComputedStyle(element).transitionProperty,
      transition: getComputedStyle(element).transitionDuration,
    }));
    expect(afterFill.width).toBeGreaterThan(0);
    expect(afterFill.transitionProperty).toBe('none');
    expect(Number.parseFloat(afterFill.transition)).toBeLessThanOrEqual(0.00001);
  });
});

test.describe('JavaScript-off rendering', () => {
  test('homepage and every content route stay readable without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();

    const routes = [
      { path: '/', heading: 'I build full-stack products and keep them running.' },
      { path: '/work/wenari', heading: 'Wenari, a money tracker I built on my own' },
      { path: '/work/occibo', heading: 'Making book exports much smaller' },
      { path: '/work/climatecraft', heading: 'A Minecraft mod about climate change' },
      { path: '/open-source/yak', heading: 'Fixes I’ve sent to Yak' },
      { path: '/404.html', heading: 'This page is not here.' },
    ];

    for (const route of routes) {
      const response = await page.goto(route.path);
      expect(response?.status(), route.path).toBe(200);
      await expect(page.locator('main h1')).toHaveText(route.heading);
      await expect(page.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute(
        'href',
        '#main-content',
      );
      await expect(page.locator('main')).not.toBeEmpty();
    }

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 2, name: 'About Merouane' })).toBeVisible();
    await expect(page.locator('#faq')).toContainText('Who is Merouane Belmokhtar?');
    await expect(page.locator('link[rel="alternate"][type="text/markdown"]')).toHaveAttribute(
      'href',
      'https://merouanos.com/index.md',
    );

    await context.close();
  });
});
