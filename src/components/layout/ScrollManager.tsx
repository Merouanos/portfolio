import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MAIN_ID = 'main-content';
const MAX_FRAMES = 300;

/**
 * Client-side navigation scroll + focus manager.
 *
 * - A new route without a hash scrolls to the top and moves focus to <main>.
 * - A hash target (`/#work`, `/#recognition`) scrolls once the target exists,
 *   which also covers lazy-loaded route chunks.
 * - Back/forward navigation uses instant scrolling; the initial entry jumps
 *   straight to a deep link when one is present.
 */
export function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const hash = location.hash.replace(/^#/, '');
    // React Router assigns the key "default" to the first history entry only.
    const isInitialEntry = location.key === 'default';
    const isPop = navigationType === 'POP';
    const behavior: ScrollBehavior = reduceMotion || isPop || isInitialEntry ? 'auto' : 'smooth';

    const focusMain = () => {
      if (isInitialEntry) return;
      document.getElementById(MAIN_ID)?.focus({ preventScroll: true });
    };

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      focusMain();
      return;
    }

    if (hash === 'top') {
      window.scrollTo({ top: 0, left: 0, behavior });
      focusMain();
      return;
    }

    let frame = 0;
    let attempts = 0;
    let cancelled = false;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' });
        focusMain();
        return;
      }
      attempts += 1;
      if (attempts < MAX_FRAMES) {
        frame = window.requestAnimationFrame(tryScroll);
      } else {
        focusMain();
      }
    };

    frame = window.requestAnimationFrame(tryScroll);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [location.key, location.hash, location.pathname, navigationType, reduceMotion]);

  return null;
}
