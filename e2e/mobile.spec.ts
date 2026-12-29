import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

test.describe('Mobile experience (390px)', () => {
  test('navigates through the animated mobile menu', async ({ page }) => {
    await page.goto('/');

    // Desktop navigation is hidden; mobile actions are visible.
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();

    const menuButton = page.getByRole('button', { name: 'Menu' });
    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await menuButton.click();

    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
    await expect(page.locator('body')).toHaveClass(/is-scroll-locked/);

    await dialog.getByRole('link', { name: /Experience/ }).click();

    await expect(page).toHaveURL(/\/#experience$/);
    await expect(dialog).toBeHidden();
    await expect(page.locator('body')).not.toHaveClass(/is-scroll-locked/);
    await expect(page.getByRole('heading', { level: 2, name: 'Experience ledger' })).toBeVisible();
  });

  test('hero calls to action and mobile document preview work with touch', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Explore my work' }).click();
    await expect(page).toHaveURL(/\/#work$/);
    await expect(page.getByRole('heading', { level: 3, name: 'Wenari' })).toBeVisible();

    await page.locator('#recognition').scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: /Preview Recommendation Letter/i }).click();
    const dialog = page.getByRole('dialog', { name: 'Recommendation Letter' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/Page 1 of 1 · Letter preview/)).toBeVisible();
    await dialog.getByRole('button', { name: 'Close preview' }).click();
    await expect(dialog).toBeHidden();
  });

  test('has no horizontal overflow on any page at 360px and 390px', async ({ page }) => {
    const routes = ['/', '/work/wenari', '/work/occibo', '/work/climatecraft', '/open-source/yak', '/missing'];
    for (const width of [390, 360]) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of routes) {
        await page.goto(route);
        await page.waitForLoadState('networkidle');
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(overflow.scrollWidth, `${route} at ${width}px`).toBeLessThanOrEqual(
          overflow.innerWidth + 1,
        );
      }
    }
  });
});
