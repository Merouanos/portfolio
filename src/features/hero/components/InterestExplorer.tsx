import { AnimatePresence, m } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { interests } from '../../../content/profile';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { EASE_OUT } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './InterestExplorer.module.css';

/**
 * WAI-ARIA tabs pattern for exploring areas of focus.
 * Each tab updates one editorial note; roving tabindex + arrow keys move between tabs.
 */
export function InterestExplorer() {
  const [activeId, setActiveId] = useState<string>(interests[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();
  const active = interests.find((interest) => interest.id === activeId) ?? interests[0];

  const focusTab = (index: number) => {
    const next = interests[index];
    if (!next) return;
    setActiveId(next.id);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % interests.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + interests.length) % interests.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = interests.length - 1;

    if (nextIndex === null) return;
    event.preventDefault();
    focusTab(nextIndex);
  };

  return (
    <div className={styles.explorer}>
      <div className={styles.head}>
        <span id="interests-label" className="mono-label text-muted">
          Areas of focus — select to inspect
        </span>
        <span className={styles.hint} aria-hidden="true">
          ← → to switch
        </span>
      </div>

      <div role="tablist" aria-labelledby="interests-label" className={styles.tabs}>
        {interests.map((interest, index) => {
          const selected = interest.id === active.id;
          return (
            <button
              key={interest.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`interest-tab-${interest.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="interest-panel"
              tabIndex={selected ? 0 : -1}
              className={cx(styles.tab, selected && styles.tabActive)}
              onClick={() => setActiveId(interest.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {interest.label}
            </button>
          );
        })}
      </div>

      <div
        id="interest-panel"
        role="tabpanel"
        aria-labelledby={`interest-tab-${active.id}`}
        tabIndex={0}
        className={styles.panel}
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={active.id}
            className={styles.note}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            {active.note}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
