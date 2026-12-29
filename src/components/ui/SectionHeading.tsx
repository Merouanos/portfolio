import type { ReactNode } from 'react';
import { cx } from '../../lib/utils/cx';
import styles from './SectionHeading.module.css';

type HeadingTone = 'default' | 'sage' | 'inverse';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  /** id applied to the h2 so sections can reference it with aria-labelledby. */
  id?: string;
  lede?: string;
  /** Optional custom content in the right-hand column (split align only). */
  aside?: ReactNode;
  align?: 'split' | 'stack';
  tone?: HeadingTone;
  /** Allows longer titles to use more width. */
  wide?: boolean;
  className?: string;
}

const eyebrowToneClass: Record<HeadingTone, string | undefined> = {
  default: undefined,
  sage: 'eyebrow--sage',
  inverse: 'eyebrow--inverse',
};

export function SectionHeading({
  eyebrow,
  title,
  id,
  lede,
  aside,
  align = 'split',
  tone = 'default',
  wide = false,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cx(styles.root, align === 'split' && styles.split, className)}>
      <div className={styles.main}>
        <p className={cx('eyebrow', eyebrowToneClass[tone])}>{eyebrow}</p>
        <h2
          id={id}
          className={cx('display', styles.title, wide && styles.wideTitle, tone === 'inverse' && styles.inverseTitle)}
        >
          {title}
        </h2>
      </div>
      {(lede || aside) && (
        <div className={styles.aside}>
          {lede && <p className={cx('body', tone === 'inverse' && styles.inverseBody)}>{lede}</p>}
          {aside}
        </div>
      )}
    </header>
  );
}
