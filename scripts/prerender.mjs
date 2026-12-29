import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const templatePath = path.join(dist, 'index.html');
const routes = ['/', '/work/wenari', '/work/occibo', '/work/climatecraft', '/open-source/yak'];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMeta(html, selector, replacement) {
  const pattern = new RegExp(`<meta\\s+${selector}[^>]*>`, 'i');
  return html.replace(pattern, replacement);
}

function withRouteMetadata(template, metadata) {
  const fullTitle =
    metadata.path === '/' ? metadata.title : `${metadata.title} — Merouane Belmokhtar`;
  const canonical = `https://merouanos.com${metadata.path}`;
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(fullTitle)}</title>`);
  html = replaceMeta(
    html,
    'name="description"',
    `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
  );
  html = replaceMeta(
    html,
    'property="og:title"',
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`,
  );
  html = replaceMeta(
    html,
    'property="og:description"',
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
  );
  html = replaceMeta(
    html,
    'property="og:url"',
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
  );
  html = replaceMeta(
    html,
    'property="og:type"',
    `<meta property="og:type" content="${metadata.path === '/' ? 'profile' : 'article'}" />`,
  );
  html = replaceMeta(
    html,
    'name="twitter:title"',
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`,
  );
  html = replaceMeta(
    html,
    'name="twitter:description"',
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
  );

  if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    );
  } else {
    html = html.replace('</head>', `<link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`);
  }

  if (metadata.noIndex) {
    html = html.replace('</head>', '<meta name="robots" content="noindex, follow" />\n  </head>');
  }

  return html;
}

function routeOutputPath(route) {
  return route === '/' ? templatePath : path.join(dist, route.slice(1), 'index.html');
}

const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

try {
  const { renderStaticPage } = await vite.ssrLoadModule('/src/ssg/renderStaticPage.tsx');
  const { getPageMetadata } = await vite.ssrLoadModule('/src/content/pageMetadata.ts');
  const template = await readFile(templatePath, 'utf8');

  for (const route of routes) {
    const metadata = getPageMetadata(route);
    const appMarkup = renderStaticPage(route);
    const rootMarkup = `<div id="root" data-prerendered="true">${appMarkup}</div>`;
    const html = withRouteMetadata(template, metadata).replace(
      /<div id="root"><\/div>/,
      rootMarkup,
    );
    const output = routeOutputPath(route);
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
    console.log(`Prerendered ${route} -> ${path.relative(root, output)}`);
  }

  const notFoundPath = path.join(dist, '404.html');
  const notFoundMarkup = renderStaticPage('/not-found-for-static-output');
  const notFoundTemplate = withRouteMetadata(template, getPageMetadata('/404')).replace(
    /<div id="root"><\/div>/,
    `<div id="root" data-prerendered="true">${notFoundMarkup}</div>`,
  );
  await writeFile(notFoundPath, notFoundTemplate, 'utf8');
  console.log('Prerendered 404 -> dist/404.html');
} finally {
  await vite.close();
}
