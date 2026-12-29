import type { Transition, Variants } from 'motion/react';

/** Shared motion presets — one easing and timing language across the site. */
export const EASE_OUT: [number, number, number, number] = [0.2, 0, 0, 1];
export const EASE_IN: [number, number, number, number] = [0.3, 0, 1, 1];

export const DURATION = {
  fast: 0.14,
  base: 0.24,
  reveal: 0.6,
  hero: 0.7,
} as const;

export const VIEWPORT = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -8% 0px',
} as const;

export const springSoft: Transition = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 0.8,
};

/** Reveal a block as it scrolls into view. `delay` is in seconds. */
export function revealVariants(delay = 0, y = 20): Variants {
  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATION.reveal, ease: EASE_OUT, delay },
    },
  };
}

/** Parent container that staggers direct children using `fadeUpItem`. */
export function staggerContainer(stagger = 0.08, delayChildren = 0.06): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

/**
 * Transform-only rise for LCP-critical elements (hero headline and visual).
 * Keeping opacity at 1 means the browser can paint them on the very first frame.
 */
export const riseItem: Variants = {
  hidden: { y: 16 },
  visible: { y: 0, transition: { duration: DURATION.hero, ease: EASE_OUT } },
};

export const scaleInItem: Variants = {
  hidden: { scale: 1.03, y: 10 },
  visible: { scale: 1, y: 0, transition: { duration: DURATION.hero, ease: EASE_OUT } },
};

export const fadeItem: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DURATION.base, ease: EASE_OUT } },
};

export const collapseTransition: Transition = {
  duration: 0.28,
  ease: EASE_OUT,
};

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.32, ease: EASE_OUT } },
};
