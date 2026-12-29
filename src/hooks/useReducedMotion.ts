import { useMediaQuery } from './useMediaQuery';

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * True when the visitor prefers reduced motion.
 * Motion components also receive `MotionConfig reducedMotion="user"`, so transform
 * animations disable themselves; this hook covers JS-driven behaviour and CSS toggles.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery(REDUCED_MOTION_QUERY);
}
