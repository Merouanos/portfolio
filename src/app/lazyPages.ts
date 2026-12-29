import { lazy } from 'react';

/**
 * Route-level code splitting for the case studies. Keeping them out of the initial
 * bundle protects the homepage's Core Web Vitals; links prefetch on intent (see AppLayout).
 */
const loaders = {
  wenari: () => import('../pages/work/WenariPage'),
  occibo: () => import('../pages/work/OcciboPage'),
  climatecraft: () => import('../pages/work/ClimateCraftPage'),
  yak: () => import('../pages/open-source/YakPage'),
} as const;

export const WenariPage = lazy(loaders.wenari);
export const OcciboPage = lazy(loaders.occibo);
export const ClimateCraftPage = lazy(loaders.climatecraft);
export const YakPage = lazy(loaders.yak);

/** Route path → chunk loader, used to prefetch a case study on hover, focus or touch. */
export const routePreloaders: Readonly<Record<string, () => Promise<unknown>>> = {
  '/work/wenari': loaders.wenari,
  '/work/occibo': loaders.occibo,
  '/work/climatecraft': loaders.climatecraft,
  '/open-source/yak': loaders.yak,
};
