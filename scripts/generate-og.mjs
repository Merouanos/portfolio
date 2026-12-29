/**
 * Renders public/og-image.png (1200×630) from an HTML template with Playwright + Edge.
 * Run: node scripts/generate-og.mjs
 */
import { chromium } from '@playwright/test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const template = path.join(here, 'og-template.html');
const output = path.join(here, '..', 'public', 'og-image.png');

const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.goto(pathToFileURL(template).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(350);
await page.screenshot({
  path: output,
  clip: { x: 0, y: 0, width: 1200, height: 630 },
});
await browser.close();
console.log(`Wrote ${output}`);
