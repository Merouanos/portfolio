import { useCallback, useState } from 'react';
import { m, useScroll, useSpring } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { activeSectionIds, sectionNav } from '../../content/navigation';
import { profile } from '../../content/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useScrolled } from '../../hooks/useScrolled';
import { cx } from '../../lib/utils/cx';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { AppLink } from '../ui/Link';
import { MobileMenu } from './MobileMenu';
import styles from './Header.module.css';

function isRouteActive(pathname: string, id: string): boolean {
  if (id === 'work') return pathname.startsWith('/work');
  if (id === 'open-source') return pathname.startsWith('/open-source');
  return false;
}

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(activeSectionIds, isHome);
  const scrolled = useScrolled(8);
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });
  const progress = reduceMotion ? scrollYProgress : smoothProgress;

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={cx('container', styles.inner)}>
        <div className={styles.brandGroup}>
          <AppLink
            to="/"
            className={styles.wordmark}
            aria-label="Merouane Belmokhtar — home"
            onClick={closeMenu}
          >
            Merouane Belmokhtar
          </AppLink>
          <Badge tone="outline" dot pulse className={styles.statusBadge}>
            UTC+1 · Remote
          </Badge>
        </div>

        <nav aria-label="Primary" className={styles.desktopNav}>
          <ul className={styles.navList}>
            {sectionNav.map((item) => {
              const active = isHome ? activeSection === item.id : isRouteActive(location.pathname, item.id);
              return (
                <li key={item.id}>
                  <AppLink
                    to={`/#${item.id}`}
                    className={styles.navLink}
                    data-active={active}
                    aria-current={active ? 'location' : undefined}
                  >
                    {item.label}
                  </AppLink>
                </li>
              );
            })}
          </ul>
          <div className={styles.actions}>
            <AppLink
              to={profile.cvHref}
              className={styles.cvLink}
              title="View CV (PDF)"
              aria-label="View CV (PDF, opens in a new tab)"
            >
              <Icon name="document" size={16} />
              <span aria-hidden="true">CV</span>
            </AppLink>
            <ButtonLink
              to="/#contact"
              size="sm"
              variant="primary"
              aria-current={isHome && activeSection === 'contact' ? 'location' : undefined}
            >
              Let’s talk
            </ButtonLink>
          </div>
        </nav>

        <div className={styles.mobileActions}>
          <ButtonLink to="/#contact" size="sm" variant="primary">
            Let’s talk
          </ButtonLink>
          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" size={17} />
            <span>Menu</span>
          </button>
        </div>
      </div>

      <m.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />
      <MobileMenu open={menuOpen} onClose={closeMenu} activeSection={isHome ? activeSection : null} />
    </header>
  );
}
