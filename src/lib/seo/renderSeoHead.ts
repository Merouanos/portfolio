import { AGENT_FILE_PATHS } from '../../content/agentPaths';
import type { PageMetadata } from '../../content/pageMetadata';
import { SITE_NAME, SITE_URL } from '../constants';

export const INDEXABLE_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_ROBOTS = 'noindex, follow';
export const FEED_TITLE = 'Merouane Belmokhtar — Case studies';
export const FEED_URL = `${SITE_URL}${AGENT_FILE_PATHS.feed}`;

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/** Serialises JSON-LD so it is safe to embed inside an inline script element. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026');
}

/**
 * Renders the route-controlled head block. The build prerender step swaps this
 * marked block into every static HTML page, so crawlers see the same metadata
 * that `Seo` keeps in sync during client-side navigation.
 */
export function renderSeoHead(metadata: PageMetadata): string {
  const canonical = `${SITE_URL}${metadata.path}`;
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const image = escapeHtml(metadata.image.src);
  const imageAlt = escapeHtml(metadata.image.alt);
  const robots = metadata.noIndex ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS;
  const showAlternates = !metadata.noIndex;
  const markdownUrl =
    showAlternates && metadata.markdownPath
      ? `${SITE_URL}${metadata.markdownPath}`
      : null;

  const lines = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="author" content="${escapeHtml(SITE_NAME)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    ...(markdownUrl
      ? [`<link rel="alternate" type="text/markdown" href="${escapeHtml(markdownUrl)}" />`]
      : []),
    ...(showAlternates
      ? [
          `<link rel="alternate" type="application/atom+xml" title="${escapeHtml(FEED_TITLE)}" href="${escapeHtml(FEED_URL)}" />`,
        ]
      : []),
    '',
    `<meta property="og:type" content="${metadata.type}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    '<meta property="og:locale" content="en_GB" />',
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${metadata.image.width}" />`,
    `<meta property="og:image:height" content="${metadata.image.height}" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    '',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
  ];

  if (metadata.jsonLd) {
    lines.push(
      `<script type="application/ld+json" id="page-json-ld">${serializeJsonLd(metadata.jsonLd)}</script>`,
    );
  }

  return `<!-- seo:start -->\n    ${lines.join('\n    ')}\n    <!-- seo:end -->`;
}
