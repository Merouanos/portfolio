import { useId, type ReactNode } from 'react';
import { cx } from '../../lib/utils/cx';
import { Reveal } from '../ui/Reveal';
import styles from './CaseSection.module.css';

interface CaseSectionProps {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: 'default' | 'recessed' | 'sage';
  className?: string;
  children: ReactNode;
}

/** Numbered editorial section used inside case studies. */
export function CaseSection({
  id,
  eyebrow,
  title,
  intro,
  tone = 'default',
  className,
  children,
}: CaseSectionProps) {
  const headingId = useId();

  return (
    <section
      id={id}
      className={cx(styles.section, tone !== 'default' && styles[tone], className)}
      aria-labelledby={headingId}
    >
      <div className="container">
        <Reveal className={styles.header}>
          <p className={cx('eyebrow', tone === 'sage' && 'eyebrow--sage')}>{eyebrow}</p>
          <h2 id={headingId} className="display">
            {title}
          </h2>
          {intro && <p className={styles.intro}>{intro}</p>}
        </Reveal>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
  );
}
