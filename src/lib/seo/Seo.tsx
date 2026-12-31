import { useEffect } from 'react';
import {
  getPageMetadata,
  type PageImage,
  type SeoType,
} from '../../content/pageMetadata';
import { SITE_NAME, SITE_URL } from '../constants';
import {
  FEED_TITLE,
  FEED_URL,
  INDEXABLE_ROBOTS,
  NOINDEX_ROBOTS,
  serializeJsonLd,
} from './renderSeoHead';

export interface SeoProps {
  /** Route path used to look up canonical metadata from `pageMetadata`. */
  path: string;
  /** Full document and share title override. */
  title?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: SeoType;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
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

function upsertAlternateLink(type: string, title: string | null, href: string | null): void {
  const existing = document.head.querySelector<HTMLLinkElement>(
    `link[rel="alternate"][type="${type}"]`,
  );
  if (!href) {
    existing?.remove();
    return;
  }
  const element = existing ?? document.createElement('link');
  if (!existing) {
    element.setAttribute('rel', 'alternate');
    element.setAttribute('type', type);
    document.head.appendChild(element);
  }
  if (title) {
    element.setAttribute('title', title);
  } else {
    element.removeAttribute('title');
  }
  element.setAttribute('href', href);
}

function upsertJsonLd(value: string | null): void {
  if (!value) {
    document.getElementById(PAGE_JSON_LD_ID)?.remove();
    return;
  }
  let script = document.getElementById(PAGE_JSON_LD_ID) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = PAGE_JSON_LD_ID;
    document.head.appendChild(script);
  }
  script.textContent = value;
}

/**
 * Keeps metadata in sync during client-side navigation. The same metadata is emitted
 * into each route's static HTML during the production prerender step.
 */
export function Seo({
  path,
  title,
  description,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  type,
  noIndex,
  jsonLd,
}: SeoProps) {
  const page = getPageMetadata(path);
  const resolvedTitle = title ?? page.title;
  const resolvedDescription = description ?? page.description;
  const resolvedType = type ?? page.type;
  const resolvedNoIndex = noIndex ?? page.noIndex ?? false;
  const resolvedImage: PageImage = {
    src: image ?? page.image.src,
    width: imageWidth ?? page.image.width,
    height: imageHeight ?? page.image.height,
    alt: imageAlt ?? page.image.alt,
  };
  const resolvedJsonLd = jsonLd ?? page.jsonLd;
  const canonical = `${SITE_URL}${page.path}`;
  const showAlternates = !resolvedNoIndex;
  const markdownUrl =
    showAlternates && page.markdownPath ? `${SITE_URL}${page.markdownPath}` : null;
  const atomUrl = showAlternates ? FEED_URL : null;
  const jsonLdString = resolvedJsonLd ? serializeJsonLd(resolvedJsonLd) : null;

  useEffect(() => {
    document.title = resolvedTitle;

    upsertMeta('name', 'description', resolvedDescription);
    upsertMeta('name', 'robots', resolvedNoIndex ? NOINDEX_ROBOTS : INDEXABLE_ROBOTS);
    upsertMeta('name', 'author', SITE_NAME);

    upsertMeta('property', 'og:type', resolvedType);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_GB');
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:title', resolvedTitle);
    upsertMeta('property', 'og:description', resolvedDescription);
    upsertMeta('property', 'og:image', resolvedImage.src);
    upsertMeta('property', 'og:image:width', String(resolvedImage.width));
    upsertMeta('property', 'og:image:height', String(resolvedImage.height));
    upsertMeta('property', 'og:image:alt', resolvedImage.alt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', resolvedTitle);
    upsertMeta('name', 'twitter:description', resolvedDescription);
    upsertMeta('name', 'twitter:image', resolvedImage.src);
    upsertMeta('name', 'twitter:image:alt', resolvedImage.alt);

    upsertCanonical(canonical);
    upsertAlternateLink('text/markdown', null, markdownUrl);
    upsertAlternateLink('application/atom+xml', FEED_TITLE, atomUrl);
    upsertJsonLd(jsonLdString);
  }, [
    resolvedTitle,
    resolvedDescription,
    resolvedType,
    resolvedNoIndex,
    resolvedImage.src,
    resolvedImage.width,
    resolvedImage.height,
    resolvedImage.alt,
    canonical,
    markdownUrl,
    atomUrl,
    jsonLdString,
  ]);

  return null;
}
