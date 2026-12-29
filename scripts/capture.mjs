/**
 * Visual QA helper: captures section screenshots at every target breakpoint,
 * plus case-study pages and key interactive states (mobile menu, preview dialog, copy feedback).
 *
 * Usage: npm run preview (in another terminal) then: node scripts/capture.mjs [baseUrl] [outDir]
 * Optionally limit widths: ONLY_WIDTHS=1440,390 node scripts/capture.mjs
 */
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const baseUrl = process.argv[2] ?? 'http://127.0.0.1:4173';
const outDir = process.argv[3] ?? 'test-results/screens';
fs.mkdirSync(outDir, { recursive: true });

const viewports = [
  { name: '1440', width: 1440, height: 900 },
  { name: '1280', width: 1280, height: 800 },
  { name: '1024', width: 1024, height: 768 },
  { name: '768', width: 768, height: 1024 },
  { name: '390', width: 390, height: 844 },
  { name: '360', width: 360, height: 800 },
];
const only = process.env.ONLY_WIDTHS?.split(',').map((value) => value.trim());
const browser = await chromium.launch({ channel: 'msedge' });

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) => setTimeout(resolve, 900));
  });
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.75;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 140));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((resolve) => setTimeout(resolve, 400));
  });
}

/** Overflow audit across every route and width. */
const overflow = [];
for (const vp of viewports) {
  if (only && !only.includes(vp.name)) continue;
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(String(error)));

  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.screenshot({ path: path.join(outDir, `home-${vp.name}-01-hero.png`) });

  const sections = ['work', 'open-source', 'about', 'experience', 'capabilities', 'beyond-code', 'recognition', 'contact'];
  let index = 2;
  for (const id of sections) {
    await page.evaluate((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;
      window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' });
    }, id);
    await page.waitForTimeout(1000);
    await page.screenshot({
      path: path.join(outDir, `home-${vp.name}-${String(index).padStart(2, '0')}-${id}.png`),
    });
    index += 1;
  }

  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(outDir, `home-${vp.name}-${String(index).padStart(2, '0')}-footer.png`),
  });

  for (const route of ['/', '/work/wenari', '/work/occibo', '/work/climatecraft', '/open-source/yak', '/not-found']) {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    if (metrics.scrollWidth > metrics.innerWidth + 1) {
      overflow.push(`${route} @ ${vp.name}px: ${metrics.scrollWidth} > ${metrics.innerWidth}`);
    }
  }
  if (errors.length) console.log(`[${vp.name}] console errors:`, errors);
  await context.close();
}
console.log(overflow.length ? `OVERFLOW: ${overflow.join('; ')}` : 'No horizontal overflow at any tested width.');

// Case studies at 1440 + 390.
if (!only || only.includes('1440') || only.includes('390')) {
  for (const vp of viewports.filter((item) => ['1440', '390'].includes(item.name))) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    for (const [name, route] of [
      ['wenari', '/work/wenari'],
      ['occibo', '/work/occibo'],
      ['climatecraft', '/work/climatecraft'],
      ['yak', '/open-source/yak'],
      ['notfound', '/not-found'],
    ]) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
      await settle(page);
      await scrollThrough(page);
      await page.screenshot({ path: path.join(outDir, `${name}-${vp.name}-full.png`), fullPage: true });
      await page.screenshot({ path: path.join(outDir, `${name}-${vp.name}-top.png`) });
    }
    await context.close();
  }
}

// Interactive states on mobile and desktop.
if (!only || only.includes('390')) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/#recognition`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, 'state-direct-hash-recognition-390.png') });
  const hashState = await page.evaluate(() => ({
    scrollY: Math.round(window.scrollY),
    headingVisible: Boolean(document.querySelector('#recognition h2')),
  }));
  console.log('direct hash state:', JSON.stringify(hashState));

  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, 'state-menu-390.png') });
  await page.getByRole('button', { name: 'Close' }).click();
  await page.waitForTimeout(350);

  await page.locator('#recognition').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: /Preview Internship Certificate/i }).click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, 'state-dialog-390.png') });
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.getByRole('button', { name: 'Copy email' }).click();
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(outDir, 'state-copied-390.png') });
  await context.close();
}

// Mobile menu at 360.
if (!only || only.includes('360')) {
  const context = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(outDir, 'state-menu-360.png') });
  await context.close();
}

await browser.close();
console.log('Screens written to', outDir);
