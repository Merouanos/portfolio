import { expect, test } from '@playwright/test';

test.describe('Homepage and project navigation', () => {
  test('loads the complete homepage without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');

    await expect(
      page.getByRole('heading', { level: 1, name: /build products and the systems behind them/i }),
    ).toBeVisible();
    await expect(page).toHaveTitle('Merouane Belmokhtar — Full-Stack Product Engineer');

    for (const id of [
      'work',
      'open-source',
      'about',
      'beyond-code',
      'recognition',
      'contact',
    ]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }

    const hero = page.locator('main section').first();
    await expect(hero.locator('svg[viewBox="0 0 900 600"]')).toBeVisible();
    await expect(hero.getByText('Blida, Algeria · UTC+1')).toBeVisible();
    await expect(hero.getByText('Open to remote roles & B2B contracts')).toBeVisible();
    await expect(hero.getByText(/TypeScript · React · React Native · Node\.js · PostgreSQL/)).toBeVisible();
    await expect(hero.getByRole('link', { name: 'Selected work' })).toBeVisible();
    await expect(hero.getByRole('link', { name: 'Let’s talk' })).toBeVisible();
    await expect(hero.getByRole('link', { name: 'Download CV' })).toHaveAttribute(
      'download',
      'Merouane-Belmokhtar-CV.pdf',
    );
    await expect(hero.getByRole('link', { name: /2 open pull requests/i })).toHaveAttribute(
      'href',
      '/open-source/yak',
    );

    const heroImage = hero.getByRole('img', { name: /Wenari store artwork/i });
    await expect(heroImage).toBeVisible();
    await expect.poll(() => heroImage.evaluate((image: HTMLImageElement) => image.naturalWidth))
      .toBeGreaterThan(0);

    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();
    for (const name of ['Selected work', 'Let’s talk', 'Download CV']) {
      const box = await hero.getByRole('link', { name, exact: true }).boundingBox();
      expect(box).not.toBeNull();
      if (box && viewport) expect(box.y + box.height).toBeLessThan(viewport.height);
    }

    expect(errors).toEqual([]);
  });

  test('section navigation scrolls smoothly, updates the URL hash and active state', async ({
    page,
  }) => {
    await page.goto('/');
    const primaryNav = page.getByRole('navigation', { name: 'Primary' });

    await primaryNav.getByRole('link', { name: 'Open Source' }).click();

    await expect(page).toHaveURL(/\/#open-source$/);
    await expect(primaryNav.getByRole('link', { name: 'Open Source' })).toHaveAttribute(
      'aria-current',
      'location',
    );
    await page.waitForFunction(
      async () => {
        const section = document.getElementById('open-source');
        if (!section) return false;

        const top = section.getBoundingClientRect().top;
        if (top <= 60 || top >= 120) return false;

        const scrollY = window.scrollY;
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const nextScrollY = window.scrollY;
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        return Math.abs(nextScrollY - scrollY) < 1 && Math.abs(window.scrollY - nextScrollY) < 1;
      },
      undefined,
      { timeout: 10_000 },
    );

    const sectionTop = await page.evaluate(() => {
      const section = document.getElementById('open-source');
      return section ? Math.round(section.getBoundingClientRect().top) : 99999;
    });
    // Clears the 64px sticky header while landing at the top of the section.
    expect(sectionTop).toBeLessThan(120);

    // Clicking an in-page link on a case study returns to the homepage at the right section.
    await page.goto('/work/occibo');
    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Recognition' })
      .click();
    await expect(page).toHaveURL(/\/#recognition$/);
    await expect(
      page.getByRole('heading', { level: 2, name: /Kind words & credentials/i }),
    ).toBeVisible();
  });

  test('walks through every case study via in-page links and browser history', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /Read the Wenari case study/i }).click();
    await expect(page).toHaveURL(/\/work\/wenari$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Wenari' })).toBeVisible();
    await expect(page).toHaveTitle('Wenari case study — AI personal finance app — Merouane Belmokhtar');

    // Interactive architecture explorer updates its inspector.
    await page.getByRole('button', { name: /API & AI orchestration/i }).click();
    await expect(page.getByRole('button', { name: /API & AI orchestration/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(page.getByText(/All AI workflows — text and voice entry/)).toBeVisible();

    // Expandable homepage-style disclosure works on the homepage.
    await page.goto('/');
    const disclosure = page.getByRole('button', { name: /Inside the architecture/i });
    await disclosure.click();
    await expect(disclosure).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByText('Mobile client → API → ledger')).toBeVisible();
    await page.getByRole('link', { name: /Read the Wenari case study/i }).click();

    // Follow the chain: Wenari → Occibo → ClimateCraft → Yak → Wenari.
    const chain = [
      { next: /Occibo Studio/, heading: 'Occibo Studio', url: /\/work\/occibo$/ },
      { next: /ClimateCraft/, heading: 'ClimateCraft', url: /\/work\/climatecraft$/ },
      { next: /Yak compiler contributions/, heading: 'Yak', url: /\/open-source\/yak$/ },
      { next: /Wenari/, heading: 'Wenari', url: /\/work\/wenari$/ },
    ];

    for (const step of chain) {
      await page
        .getByRole('complementary', { name: 'Next case study' })
        .getByRole('link', { name: step.next })
        .click();
      await expect(page).toHaveURL(step.url);
      await expect(page.getByRole('heading', { level: 1, name: step.heading })).toBeVisible();
      await expect(page).toHaveTitle(/— Merouane Belmokhtar$/);
    }

    // Browser back/forward still work across lazy-loaded routes.
    await page.goBack();
    await expect(page).toHaveURL(/\/open-source\/yak$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Yak' })).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(/\/work\/wenari$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Wenari' })).toBeVisible();
  });

  test('unknown URLs render the designed 404 page', async ({ page }) => {
    await page.goto('/not-a-real-page');
    await expect(
      page.getByRole('heading', { level: 1, name: /This page isn’t in the ledger/i }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Back to the homepage' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /build products and the systems behind them/i }),
    ).toBeVisible();
  });
});

test.describe('Contact and documents', () => {
  test('copies the email address and shows announced success feedback', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();

    const copyButton = page.getByRole('button', { name: 'Copy email' });
    await copyButton.click();

    await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible();
    await expect(page.getByText('Email address copied to clipboard.')).toBeVisible();
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toBe('jessemerouane@gmail.com');

    await expect(page.getByRole('link', { name: 'jessemerouane@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:jessemerouane@gmail.com',
    );
  });

  test('previews, opens and downloads the original PDF documents', async ({ page, request }) => {
    await page.goto('/');
    await page.locator('#recognition').scrollIntoViewIfNeeded();

    // Every document URL responds with a real PDF.
    const pdfPaths = [
      '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
      '/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
      '/documents/Merouane-Belmokhtar-CV.pdf',
    ];
    for (const pdfPath of pdfPaths) {
      const response = await request.get(pdfPath);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('pdf');
    }

    // Both LinkedIn recommendations are present, with expandable full text.
    const recognition = page.locator('#recognition');
    await recognition.scrollIntoViewIfNeeded();
    await expect(recognition.getByText('Dr.-Ing. Thomas M. Buro')).toBeVisible();
    await expect(recognition.getByText('Kostiantyn Popov')).toBeVisible();
    const fullRecButtons = recognition.getByRole('button', { name: 'Read the full recommendation' });
    await expect(fullRecButtons).toHaveCount(2);
    await fullRecButtons.first().click();
    await expect(
      recognition.getByText(/I have had the pleasure of working with Merouane Belmokhtar/),
    ).toBeVisible();

    // Wenari links: live web app + Play Store, and a phone number in contact.
    await page.goto('/');
    const wenariWork = page.locator('#work');
    await expect(wenariWork.getByRole('link', { name: /Open the web app/i })).toHaveAttribute(
      'href',
      'https://wenari-mobile.vercel.app/',
    );
    await expect(wenariWork.getByRole('link', { name: /Google Play/i })).toHaveAttribute(
      'href',
      'https://play.google.com/store/apps/details?id=com.wenari.app',
    );
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(page.getByRole('link', { name: '+213 562 745 735' }).first()).toHaveAttribute(
      'href',
      'tel:+213562745735',
    );
    await page.locator('#recognition').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    // Preview dialog: open, switch page, close via Escape, focus returns to trigger.
    const trigger = page.getByRole('button', { name: /Preview Internship Certificate/i });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Internship Certificate' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/Page 1 of 2 · English preview/)).toBeVisible();

    await dialog.getByRole('button', { name: 'Deutsch' }).click();
    await expect(dialog.getByText(/Page 2 of 2 · Deutsch preview/)).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    // Open PDF link targets a new tab with safe rel attributes.
    const openLink = page
      .locator('#recognition')
      .getByRole('link', { name: /Open PDF/ })
      .first();
    await expect(openLink).toHaveAttribute(
      'href',
      '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
    );
    await expect(openLink).toHaveAttribute('target', '_blank');
    await expect(openLink).toHaveAttribute('rel', 'noopener noreferrer');

    // Download CV triggers a file download with a clean filename.
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#contact').getByRole('link', { name: 'Download CV', exact: true }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('Merouane-Belmokhtar-CV.pdf');
  });

  test('respects prefers-reduced-motion while keeping every flow usable', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.goto('/');

    expect(
      await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
    ).toBe('auto');

    const disclosure = page.getByRole('button', { name: /Inside the architecture/i });
    await disclosure.click();
    await expect(page.getByText('Mobile client → API → ledger')).toBeVisible();

    await page.getByRole('link', { name: /2 open pull requests/i }).click();
    await expect(page).toHaveURL(/\/open-source\/yak$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Yak' })).toBeVisible();

    await page.goto('/');
    await page.locator('#recognition').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: /Preview Internship Certificate/i }).click();
    await expect(page.getByRole('dialog', { name: 'Internship Certificate' })).toBeVisible();
    await page.getByRole('button', { name: 'Close preview' }).click();
    await expect(page.getByRole('dialog', { name: 'Internship Certificate' })).toBeHidden();

    await context.close();
  });
});
