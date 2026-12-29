/**
 * Captures the homepage at the requested responsive widths and case studies at
 * mobile and desktop sizes.
 *
 * Usage: npm run build && npm run preview (in another terminal), then
 * node scripts/capture.mjs [baseUrl] [outputDirectory]
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const baseUrl = process.argv[2] ?? 'http://127.0.0.1:4173';
const outDir = process.argv[3] ?? 'test-results/screens';
const viewports = [
  { name: '360', width: 360, height: 800 },
  { name: '390', width: 390, height: 844 },
  { name: '768', width: 768, height: 1024 },
  { name: '1440', width: 1440, height: 900 },
];
const caseStudies = [
  ['wenari', '/work/wenari'],
  ['occibo', '/work/occibo'],
  ['climatecraft', '/work/climatecraft'],
  ['yak', '/open-source/yak'],
];

fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });

async function settle(page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);
}

async function loadLazyContent(page) {
  await page.evaluate(async () => {
    const step = Math.max(window.innerHeight * 0.8, 500);
    for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
      window.scrollTo({ top, behavior: 'instant' });
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(250);
}

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await settle(page);
    await page.screenshot({
      path: path.join(outDir, `homepage-${viewport.name}.png`),
    });
    await loadLazyContent(page);
    await page.screenshot({
      path: path.join(outDir, `homepage-${viewport.name}-full.png`),
      fullPage: true,
    });

    const metrics = await page.evaluate(() => ({
      viewportWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      documentHeight: document.documentElement.scrollHeight,
    }));
    console.log(`Homepage ${viewport.name}px: ${JSON.stringify(metrics)}`);
    await page.close();
  }

  for (const viewport of viewports.filter(({ name }) => name === '390' || name === '1440')) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
    });
    for (const [name, route] of caseStudies) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
      await settle(page);
      await loadLazyContent(page);
      await page.screenshot({
        path: path.join(outDir, `${name}-${viewport.name}-full.png`),
        fullPage: true,
      });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.screenshot({
        path: path.join(outDir, `${name}-${viewport.name}.png`),
      });
    }
    await page.close();
  }
} finally {
  await browser.close();
}

console.log(`Screenshots written to ${outDir}`);
