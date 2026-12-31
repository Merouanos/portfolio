import { AnimatePresence, m } from 'motion/react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { drawerNav } from '../../content/navigation';
import { profile, socials } from '../../content/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { EASE_OUT, fadeUpItem, staggerContainer } from '../../lib/motion/variants';
import { cx } from '../../lib/utils/cx';
import { AlgerianFlag } from '../ui/AlgerianFlag';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { AppLink } from '../ui/Link';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string | null;
}

const FOCUSABLE_SELECTOR = 'a[href], button:not([disabled])';

/**
 * Full-screen mobile navigation drawer.
 * - Portalled to <body> so the header's backdrop-filter can't trap fixed positioning.
 * - Modal dialog semantics, focus trap, Escape to close, scroll lock, focus restoration.
 */
export function MobileMenu({ open, onClose, activeSection }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.classList.add('is-scroll-locked');
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('is-scroll-locked');
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <div className={styles.topBar}>
            <span className={styles.wordmark}>Merouane Belmokhtar</span>
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              onClick={onClose}
            >
              <Icon name="close" size={18} />
              <span>Close</span>
            </button>
          </div>

          <m.nav
            aria-label="Site sections"
            className={styles.nav}
            variants={staggerContainer(0.045, 0.04)}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
          >
            <ul className={styles.list}>
              {drawerNav.map((item, index) => (
                <m.li key={item.id} variants={fadeUpItem}>
                  <AppLink
                    to={`/#${item.id}`}
                    className={styles.navLink}
                    data-active={activeSection === item.id}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    onClick={onClose}
                  >
                    <span className={cx(styles.navIndex, 'num')}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className={styles.navLabel}>{item.label}</span>
                    <Icon name="arrow-up-right" size={20} className={styles.navArrow} />
                  </AppLink>
                </m.li>
              ))}
            </ul>
          </m.nav>

          <div className={styles.footer}>
            <ButtonLink
              to={profile.cvHref}
              variant="primary"
              size="md"
              iconStart="download"
              download="Merouane-Belmokhtar-CV.pdf"
              className={styles.cvButton}
              onClick={onClose}
            >
              Download CV (PDF)
            </ButtonLink>
            <div className={styles.footerMeta}>
              <AppLink to={`mailto:${profile.email}`} className={styles.emailLink} onClick={onClose}>
                {profile.email}
              </AppLink>
              <AppLink to={profile.phoneHref} className={styles.emailLink} onClick={onClose}>
                Call {profile.phone}
              </AppLink>
              <div className={styles.socials}>
                {socials.map((social) => (
                  <AppLink
                    key={social.label}
                    to={social.href}
                    className={styles.socialLink}
                    onClick={onClose}
                  >
                    {social.label}
                  </AppLink>
                ))}
              </div>
              <p className={styles.location}>
                <AlgerianFlag className={styles.flag} decorative />
                <span>Blida, Algeria · UTC+1</span>
              </p>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
