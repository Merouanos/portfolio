import { useSyncExternalStore } from 'react';

function getMediaQuery(query: string): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null;
  }
  return window.matchMedia(query);
}

export function subscribeToMediaQuery(query: string, onChange: () => void): () => void {
  const mql = getMediaQuery(query);
  if (!mql) return () => undefined;
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

export function getMediaQuerySnapshot(query: string): boolean {
  return getMediaQuery(query)?.matches ?? false;
}

/** Tracks a CSS media query with useSyncExternalStore — safe for tests and older browsers. */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => subscribeToMediaQuery(query, onChange),
    () => getMediaQuerySnapshot(query),
    () => false,
  );
}
