/** URL classification helpers shared by link and navigation components. */

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//i.test(href) || href.startsWith('//');
}

export function isFileUrl(href: string): boolean {
  return href.startsWith('/documents/') || /\.pdf($|[?#])/i.test(href);
}

export function isHashHref(href: string): boolean {
  return href.startsWith('#') || href.startsWith('/#');
}
