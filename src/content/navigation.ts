import type { NavItem } from '../types';

export const sectionNav: NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'about', label: 'About' },
  { id: 'beyond-code', label: 'Beyond Code' },
  { id: 'recognition', label: 'Recognition' },
];

export const drawerNav: NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'beyond-code', label: 'Beyond Code' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'contact', label: 'Contact' },
];

/** Document order used by the scroll-spy. `about` wraps philosophy, experience and capabilities. */
export const activeSectionIds = [
  'work',
  'open-source',
  'about',
  'beyond-code',
  'recognition',
  'contact',
] as const;

export const routeThread = [
  { label: 'Wenari case study', href: '/work/wenari' },
  { label: 'Occibo case study', href: '/work/occibo' },
  { label: 'ClimateCraft case study', href: '/work/climatecraft' },
  { label: 'Yak contribution notes', href: '/open-source/yak' },
];
