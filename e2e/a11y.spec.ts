import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'Wenari case study', path: '/work/wenari' },
  { name: 'Occibo case study', path: '/work/occibo' },
  { name: 'ClimateCraft case study', path: '/work/climatecraft' },
  { name: 'Yak contribution notes', path: '/open-source/yak' },
  { name: 'not found page', path: '/does-not-exist' },
];

test.describe('Automated accessibility audits (axe-core, WCAG 2.2 AA)', () => {
  for (const target of pages) {
    test(`${target.name} has no detectable WCAG A/AA violations`, async ({ page }) => {
      await page.goto(target.path);
      await page.waitForLoadState('networkidle');
      await page.evaluate(async () => {
        await document.fonts.ready;
        // Let entrance animations and the below-the-fold chunk settle before auditing.
        await new Promise((resolve) => setTimeout(resolve, 1200));
      });
      if (target.path === '/') {
        await page.locator('#recognition').waitFor({ state: 'attached' });
      }

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(
        results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          nodes: violation.nodes.map((node) => node.target.join(' ')),
        })),
      ).toEqual([]);
    });
  }

  test('mobile menu dialog passes while open', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeVisible();
    await page.waitForTimeout(500);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        nodes: violation.nodes.map((node) => node.target.join(' ')),
      })),
    ).toEqual([]);
  });
});
