/**
 * Renders public/og-image.png and the route-specific case-study share cards
 * (public/og/*.png, 1200×630) with Playwright + Edge.
 * Run: node scripts/generate-og.mjs
 */
import { chromium } from '@playwright/test';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const publicDir = path.join(root, 'public');
const homeTemplate = path.join(here, 'og-template.html');
const homeOutput = path.join(publicDir, 'og-image.png');
const routeOutputDir = path.join(publicDir, 'og');

const fontUrl = (file) => pathToFileURL(path.join(publicDir, 'fonts', file)).href;
const imageUrl = (file) => pathToFileURL(path.join(publicDir, 'images', file)).href;

const routeCards = [
  {
    id: 'wenari',
    eyebrow: 'Merouane Belmokhtar · Case study',
    title: 'Wenari — a money tracker built solo',
    summary:
      'React Native, Expo, Node.js and PostgreSQL — live on the web and Google Play, with 140+ currencies and seven languages.',
    image: 'wenari-wide-1280.webp',
    metrics: [
      ['140+', 'currencies in one ledger'],
      ['7', 'languages, localised end to end'],
      ['Web + Android', 'live releases'],
    ],
  },
  {
    id: 'occibo',
    eyebrow: 'Merouane Belmokhtar · Case study',
    title: 'Occibo — smaller book export archives',
    summary:
      'Full-stack work at IndieKidz GmbH, Berlin: asset exports cut from about 860 MB to about 150 MB, plus reliability, auth and observability.',
    image: 'occibo-story-example-1200.webp',
    metrics: [
      ['~83%', 'smaller asset export ZIPs'],
      ['0 → 1', 'Grafana monitoring'],
      ['2', 'signed records'],
    ],
  },
  {
    id: 'climatecraft',
    eyebrow: 'Merouane Belmokhtar · Case study',
    title: 'ClimateCraft — a Minecraft climate mod',
    summary:
      'Built solo for Project 2042: first playable in two weeks, then 400+ organic downloads with no paid marketing.',
    image: 'climatecraft-gameplay-1024.webp',
    metrics: [
      ['2 weeks', 'to first playable'],
      ['400+', 'organic downloads'],
      ['0', 'ad spend'],
    ],
  },
  {
    id: 'yak',
    eyebrow: 'Merouane Belmokhtar · Open source',
    title: 'Yak pull requests — Rust and SWC',
    summary:
      'Two open pull requests: preserving default className for falsy CSS conditions and reporting dynamic CSS selectors at build time.',
    image: 'yak-pr-871-code.svg',
    metrics: [
      ['2', 'open pull requests'],
      ['47', 'parser tests added'],
      ['16', 'selector fixtures'],
    ],
  },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function routeCardHtml(card) {
  const metrics = card.metrics
    .map(
      ([value, label]) =>
        `<div class="metric"><strong>${escapeHtml(value)}</strong><span>${escapeHtml(label)}</span></div>`,
    )
    .join('');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      @font-face {
        font-family: 'Schibsted Grotesk';
        src: url('${fontUrl('schibsted-grotesk-latin-wght.woff2')}') format('woff2');
        font-weight: 200 800;
        font-display: block;
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1200px;
        height: 630px;
        overflow: hidden;
        background: #f7f9fc;
        color: #111827;
        font-family: 'Schibsted Grotesk', Arial, sans-serif;
      }
      .card {
        display: grid;
        grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
        align-items: center;
        gap: 48px;
        width: 1200px;
        height: 630px;
        padding: 50px 60px 78px;
      }
      .eyebrow {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #1d4ed8;
        font-size: 15px;
        font-weight: 650;
        line-height: 1.4;
      }
      .eyebrow::before { width: 9px; height: 9px; background: #1d4ed8; content: ''; }
      h1 {
        max-width: 15ch;
        margin-top: 20px;
        font-size: 50px;
        font-weight: 650;
        letter-spacing: -3px;
        line-height: 1.01;
        text-wrap: balance;
      }
      .summary {
        max-width: 540px;
        margin-top: 18px;
        color: #46536a;
        font-size: 18px;
        line-height: 1.45;
      }
      .metrics {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
        margin-top: 24px;
        border-top: 1px solid #aab6c8;
        padding-top: 14px;
      }
      .metric { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
      .metric strong {
        color: #111827;
        font-size: 22px;
        font-weight: 680;
        letter-spacing: -0.6px;
        line-height: 1.15;
      }
      .metric span { color: #46536a; font-size: 12.5px; line-height: 1.3; }
      .visual {
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid #d7deea;
        background: #ffffff;
        padding: 14px;
      }
      .visual img {
        display: block;
        width: 100%;
        max-height: 370px;
        object-fit: contain;
      }
      .status {
        position: absolute;
        left: 60px;
        bottom: 34px;
        display: flex;
        align-items: center;
        gap: 10px;
        color: #46536a;
        font-size: 14px;
        line-height: 1.4;
      }
      .status strong { color: #111827; font-weight: 650; }
      .rule { width: 1px; height: 14px; background: #aab6c8; }
      .site {
        position: absolute;
        right: 60px;
        bottom: 34px;
        color: #1d4ed8;
        font-family: ui-monospace, Consolas, monospace;
        font-size: 12px;
        letter-spacing: 0.15px;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <section class="copy">
        <p class="eyebrow">${escapeHtml(card.eyebrow)}</p>
        <h1>${escapeHtml(card.title)}</h1>
        <p class="summary">${escapeHtml(card.summary)}</p>
        <div class="metrics">${metrics}</div>
      </section>
      <figure class="visual">
        <img src="${imageUrl(card.image)}" alt="" />
      </figure>
      <p class="status">
        <strong>Blida, Algeria · UTC+1</strong>
        <span class="rule" aria-hidden="true"></span>
        Open to remote roles and B2B contracts
      </p>
      <p class="site">merouanos.com</p>
    </main>
  </body>
</html>`;
}

async function screenshotPage(page, url, output) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({
    path: output,
    clip: { x: 0, y: 0, width: 1200, height: 630 },
  });
}

const browser = await chromium.launch({ channel: 'msedge' });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });

  await screenshotPage(page, pathToFileURL(homeTemplate).href, homeOutput);
  console.log(`Wrote ${path.relative(root, homeOutput)}`);

  await mkdir(routeOutputDir, { recursive: true });
  for (const card of routeCards) {
    const tempHtml = path.join(here, `.og-${card.id}.html`);
    const output = path.join(routeOutputDir, `${card.id}.png`);
    await writeFile(tempHtml, routeCardHtml(card), 'utf8');
    try {
      await screenshotPage(page, pathToFileURL(tempHtml).href, output);
      console.log(`Wrote ${path.relative(root, output)}`);
    } finally {
      await rm(tempHtml, { force: true });
    }
  }
} finally {
  await browser.close();
}
