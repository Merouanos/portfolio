import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { cx } from '../../lib/utils/cx';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollManager } from './ScrollManager';
import styles from './AppLayout.module.css';

/** Shared application shell: skip link, sticky header, main landmark and footer. */
export function AppLayout() {
  const location = useLocation();
  const isInitialRender = useRef(true);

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
        {/* Initial page paints without an opacity fade so LCP is never delayed; route changes fade in. */}
        <div key={location.pathname} className={cx(!isInitialRender.current && styles.pageEnter)}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  );
}
