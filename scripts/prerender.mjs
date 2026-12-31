import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const templatePath = path.join(dist, 'index.html');

const seoBlockPattern = /([ \t]*)<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

function withRouteMetadata(template, metadata, renderSeoHead) {
  if (!seoBlockPattern.test(template)) {
    throw new Error('index.html is missing the <!-- seo:start --> / <!-- seo:end --> block.');
  }
  return template.replace(
    seoBlockPattern,
    (_match, indent) => `${indent}${renderSeoHead(metadata).replaceAll('\n', `\n${indent}`)}`,
  );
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
  const { getPageMetadata, PRERENDER_ROUTES } = await vite.ssrLoadModule(
    '/src/content/pageMetadata.ts',
  );
  const { renderSeoHead } = await vite.ssrLoadModule('/src/lib/seo/renderSeoHead.ts');
  const template = await readFile(templatePath, 'utf8');

  for (const route of PRERENDER_ROUTES) {
    const metadata = getPageMetadata(route);
    const appMarkup = renderStaticPage(route);
    const rootMarkup = `<div id="root" data-prerendered="true">${appMarkup}</div>`;
    const html = withRouteMetadata(template, metadata, renderSeoHead).replace(
      /<div id="root"><\/div>/,
      () => rootMarkup,
    );
    const output = routeOutputPath(route);
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html, 'utf8');
    console.log(`Prerendered ${route} -> ${path.relative(root, output)}`);
  }

  const notFoundPath = path.join(dist, '404.html');
  const notFoundMarkup = renderStaticPage('/not-found-for-static-output');
  const notFoundTemplate = withRouteMetadata(
    template,
    getPageMetadata('/404'),
    renderSeoHead,
  ).replace(
    /<div id="root"><\/div>/,
    () => `<div id="root" data-prerendered="true">${notFoundMarkup}</div>`,
  );
  await writeFile(notFoundPath, notFoundTemplate, 'utf8');
  console.log('Prerendered 404 -> dist/404.html');
} finally {
  await vite.close();
}
