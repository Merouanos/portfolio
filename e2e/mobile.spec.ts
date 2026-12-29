import { expect, test } from '@playwright/test';

test.describe('Responsive layout', () => {
  for (const width of [360, 390, 768, 1440]) {
    test(`has no horizontal overflow and keeps project content visible at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
      await page.goto('/');
      await expect(
        page.getByRole('heading', {
          level: 1,
          name: 'I build full-stack products and keep them running.',
        }),
      ).toBeVisible();

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        offenders: Array.from(document.querySelectorAll('body *'))
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName,
              id: (element as HTMLElement).id,
              className:
                typeof (element as HTMLElement).className === 'string'
                  ? (element as HTMLElement).className
                  : '',
              left: Math.round(rect.left),
              right: Math.round(rect.right),
            };
          })
          .filter((element) => element.right > window.innerWidth + 1 || element.left < -1)
          .slice(0, 8),
      }));
      expect(overflow.scrollWidth, `layout at ${width}px`).toBeLessThanOrEqual(
        overflow.innerWidth + 1,
      );

      await page.getByRole('link', { name: 'See my work' }).click();
      await expect(page).toHaveURL(/\/#work$/);
      await expect(page.locator('#work')).toBeInViewport();
    });
  }
});
