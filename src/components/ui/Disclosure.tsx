import { AnimatePresence, m } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { collapseTransition } from '../../lib/motion/variants';
import { cx } from '../../lib/utils/cx';
import { Icon } from './Icon';
import styles from './Disclosure.module.css';

interface DisclosureProps {
  label: string;
  children: ReactNode;
  className?: string;
  panelClassName?: string;
}

/**
 * Accessible expandable drawer (aria-expanded + aria-controls).
 * Animates height with Motion; renders instantly when reduced motion is preferred.
 */
export function Disclosure({ label, children, className, panelClassName }: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const reduceMotion = useReducedMotion();

  return (
    <div className={cx(styles.root, className)} data-open={open ? 'true' : 'false'}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className={styles.label}>{label}</span>
        <span className={styles.icon} aria-hidden="true">
          <Icon name="chevron-down" size={18} />
        </span>
      </button>

      {reduceMotion ? (
        open ? (
          <div id={panelId} className={cx(styles.panel, panelClassName)}>
            {children}
          </div>
        ) : null
      ) : (
        <AnimatePresence initial={false}>
          {open && (
            <m.div
              key="panel"
              id={panelId}
              className={styles.collapse}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={collapseTransition}
            >
              <div className={cx(styles.panel, panelClassName)}>{children}</div>
            </m.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
