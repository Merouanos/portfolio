import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'Wenari case study', path: '/work/wenari' },
  { name: 'Occibo case study', path: '/work/occibo' },
  { name: 'ClimateCraft case study', path: '/work/climatecraft' },
  { name: 'Yak contributions', path: '/open-source/yak' },
  { name: 'not found page', path: '/not-a-real-page' },
];

test.describe('Automated accessibility audits (axe-core, WCAG 2.2 AA)', () => {
  for (const target of pages) {
    test(`${target.name} has no detectable WCAG A/AA violations`, async ({ page }) => {
      await page.goto(target.path);
      await page.waitForLoadState('networkidle');
      await page.evaluate(() => document.fonts.ready);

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
});
