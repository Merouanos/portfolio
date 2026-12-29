import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { routePreloaders } from '../../app/lazyPages';
import { cx } from '../../lib/utils/cx';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollManager } from './ScrollManager';
import styles from './AppLayout.module.css';

function preloadHref(href: string | null): void {
  if (!href) return;
  const path = href.split('#')[0] ?? '';
  routePreloaders[path]?.();
}

/**
 * Prefetches lazy case-study chunks when a visitor shows intent (hover, focus or tap).
 * The homepage stays lean, while navigation from it feels instant.
 */
function useRoutePrefetch(): void {
  useEffect(() => {
    const handleIntent = (event: Event) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href]');
      if (anchor) preloadHref(anchor.getAttribute('href'));
    };

    document.addEventListener('pointerover', handleIntent, { passive: true });
    document.addEventListener('pointerdown', handleIntent, { passive: true });
    document.addEventListener('focusin', handleIntent);
    return () => {
      document.removeEventListener('pointerover', handleIntent);
      document.removeEventListener('pointerdown', handleIntent);
      document.removeEventListener('focusin', handleIntent);
    };
  }, []);
}

/** Shared application shell: skip link, sticky header, main landmark and footer. */
export function AppLayout() {
  const location = useLocation();
  const isInitialRender = useRef(true);
  useRoutePrefetch();

  useEffect(() => {
    isInitialRender.current = false;
  }, []);

  return (
    <div className={styles.app} id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollManager />
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        {/* While a case-study chunk loads, main keeps its height so the footer stays below the fold (no CLS). */}
        <Suspense fallback={null}>
          {/* Initial page paints without an opacity fade so LCP is never delayed; route changes fade in. */}
          <div
            key={location.pathname}
            className={cx(!isInitialRender.current && styles.pageEnter)}
          >
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
