import { useEffect } from 'react';
import { DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT, SITE_NAME, SITE_URL } from '../constants';

export interface SeoProps {
  /** Page title without the site suffix — the suffix is appended automatically. */
  title: string;
  description: string;
  /** Route path, e.g. `/work/wenari` or `/`. */
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

const PAGE_JSON_LD_ID = 'page-json-ld';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function upsertRobots(content: string | null): void {
  let element = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (content === null) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute('name', 'robots');
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Keeps document metadata in sync with the active route in this client-rendered app.
 * Static markup in index.html carries the homepage defaults for crawlers and social scrapers.
 */
export function Seo({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  type = 'website',
  noIndex = false,
  jsonLd,
}: SeoProps) {
  const fullTitle = path === '/' ? title : `${title} — ${SITE_NAME}`;
  const canonical = `${SITE_URL}${path}`;
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', imageAlt);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
    upsertMeta('name', 'twitter:image:alt', imageAlt);
    upsertCanonical(canonical);
    upsertRobots(noIndex ? 'noindex, follow' : null);

    if (jsonLdString) {
      let script = document.getElementById(PAGE_JSON_LD_ID) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = PAGE_JSON_LD_ID;
        document.head.appendChild(script);
      }
      script.textContent = jsonLdString;
    } else {
      document.getElementById(PAGE_JSON_LD_ID)?.remove();
    }
  }, [fullTitle, description, canonical, image, imageAlt, type, noIndex, jsonLdString]);

  return null;
}
