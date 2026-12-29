import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollManager } from './ScrollManager';
import styles from './AppLayout.module.css';

export function AppLayout() {
  return (
    <div className={styles.app} id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <ScrollManager />
      <Header />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
