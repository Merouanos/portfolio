import type { ReactNode } from 'react';
import { cx } from '../../lib/utils/cx';
import styles from './Tag.module.css';

type TagTone = 'default' | 'sage' | 'inverse';

interface TagListProps {
  items: readonly string[];
  tone?: TagTone;
  className?: string;
  label?: string;
}

export function TagList({ items, tone = 'default', className, label }: TagListProps) {
  return (
    <ul className={cx(styles.list, className)} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <span className={cx(styles.tag, tone !== 'default' && styles[tone])}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface TagProps {
  children: ReactNode;
  tone?: TagTone;
  className?: string;
}

export function Tag({ children, tone = 'default', className }: TagProps) {
  return <span className={cx(styles.tag, tone !== 'default' && styles[tone], className)}>{children}</span>;
}
