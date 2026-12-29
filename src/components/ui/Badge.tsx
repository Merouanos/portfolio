import type { ReactNode } from 'react';
import { cx } from '../../lib/utils/cx';
import styles from './Badge.module.css';

type BadgeTone = 'primary' | 'sage' | 'neutral' | 'outline' | 'inverse';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
}

/** Compact monospace metadata label. Never the only carrier of meaning. */
export function Badge({ children, tone = 'neutral', dot = false, pulse = false, className }: BadgeProps) {
  const dotClass = cx(styles.dot, tone === 'sage' && styles.dotSage, tone === 'inverse' && styles.dotInverse, pulse && styles.dotPulse);
  return (
    <span className={cx(styles.badge, styles[tone], className)}>
      {dot && <span className={dotClass} aria-hidden="true" />}
      {children}
    </span>
  );
}
