import { AnimatePresence, m } from 'motion/react';
import { useState } from 'react';
import { Icon } from '../../../components/ui/Icon';
import { TagList } from '../../../components/ui/Tag';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { EASE_OUT } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import type { ArchitectureNode } from '../../../types';
import styles from './ArchitectureExplorer.module.css';

interface ArchitectureExplorerProps {
  nodes: readonly ArchitectureNode[];
  flowNote: string;
}

/**
 * Interactive, keyboard-friendly architecture diagram: select a layer to read what it does
 * and why it exists. Built from semantic buttons + a live inspector — no canvas or image map.
 */
export function ArchitectureExplorer({ nodes, flowNote }: ArchitectureExplorerProps) {
  const first = nodes[0];
  const [activeId, setActiveId] = useState(first ? first.id : '');
  const reduceMotion = useReducedMotion();
  const active = nodes.find((node) => node.id === activeId) ?? first;

  if (!active) return null;

  return (
    <div className={styles.explorer}>
      <ol className={styles.flow} aria-label="Architecture layers — select one to inspect">
        {nodes.map((node, index) => {
          const selected = node.id === active.id;
          return (
            <li key={node.id} className={styles.flowItem}>
              <button
                type="button"
                className={cx(styles.node, selected && styles.nodeActive)}
                aria-pressed={selected}
                onClick={() => setActiveId(node.id)}
              >
                <span className={cx(styles.nodeIndex, 'num')}>{node.index}</span>
                <span className={styles.nodeTitle}>{node.title}</span>
                <span className={styles.nodeSubtitle}>{node.subtitle}</span>
              </button>
              {index < nodes.length - 1 && (
                <span className={styles.connector} aria-hidden="true">
                  <Icon name="arrow-right" size={16} />
                </span>
              )}
            </li>
          );
        })}
      </ol>

      <div className={styles.inspector} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={active.id}
            className={styles.inspectorInner}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
          >
            <div className={styles.inspectorMeta}>
              <p className={styles.inspectorKicker}>Layer {active.index}</p>
              <h3 className={styles.inspectorTitle}>{active.title}</h3>
              <p className={styles.inspectorSubtitle}>{active.subtitle}</p>
              <TagList
                items={active.stack}
                className={styles.stackTags}
                label={`${active.title} stack`}
              />
            </div>
            <div>
              <p className={styles.inspectorLabel}>What it does &amp; why</p>
              <p className={styles.rationale}>{active.rationale}</p>
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      <p className={styles.note}>
        <Icon name="shield" size={16} className={styles.noteIcon} />
        <span>{flowNote}</span>
      </p>
    </div>
  );
}
