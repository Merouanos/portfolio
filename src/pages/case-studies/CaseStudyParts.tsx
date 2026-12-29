import { useId, type ReactNode } from 'react';
import { TagList } from '../../components/ui/Tag';
import { cx } from '../../lib/utils/cx';
import type { FlowStep, ProductDecision, ProductScreen } from '../../types';
import styles from './CaseStudyParts.module.css';

interface DetailSectionProps {
  eyebrow?: string;
  title: ReactNode;
  layout?: 'split' | 'stacked';
  children: ReactNode;
}

/** Editorial case-study section with a split heading/copy rhythm on desktop. */
export function DetailSection({
  eyebrow,
  title,
  layout = 'split',
  children,
}: DetailSectionProps) {
  const headingId = useId();

  return (
    <section
      className={cx(styles.section, layout === 'stacked' && styles.stacked)}
      aria-labelledby={headingId}
    >
      <header className={styles.heading}>
        {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
      </header>
      <div className={styles.content}>{children}</div>
    </section>
  );
}

interface FlowStepsProps {
  steps: readonly FlowStep[];
  label: string;
}

/** A compact numbered flow built from real process steps. */
export function FlowSteps({ steps, label }: FlowStepsProps) {
  return (
    <ol className={styles.flow} aria-label={label}>
      {steps.map((step) => (
        <li key={step.index} className={styles.flowStep}>
          <span className={cx(styles.flowIndex, 'num')}>{step.index}</span>
          <h3 className={styles.flowTitle}>{step.label}</h3>
          <p className={styles.flowDetail}>{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

interface DecisionGridProps {
  decisions: readonly ProductDecision[];
}

/** Four real product decisions, including the trade-off and outcome. */
export function DecisionGrid({ decisions }: DecisionGridProps) {
  return (
    <div className={styles.decisionGrid}>
      {decisions.map((decision) => (
        <article key={decision.index} className={styles.decisionCard}>
          <p className={cx(styles.cardIndex, 'num')}>{decision.index}</p>
          <h3>{decision.title}</h3>
          <dl className={styles.decisionList}>
            <div>
              <dt>Problem</dt>
              <dd>{decision.problem}</dd>
            </div>
            <div>
              <dt>Decision</dt>
              <dd>{decision.decision}</dd>
            </div>
            <div>
              <dt>Outcome</dt>
              <dd>{decision.outcome}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}

interface InfoGridItem {
  id: string;
  title: string;
  detail: string;
  meta?: string;
}

interface InfoGridProps {
  items: readonly InfoGridItem[];
  columns?: 2 | 3;
}

/** Scannable cards for mechanisms, systems, process steps and areas of ownership. */
export function InfoGrid({ items, columns = 3 }: InfoGridProps) {
  return (
    <div className={cx(styles.effectGrid, columns === 2 && styles.twoColumn)}>
      {items.map((item) => (
        <article key={item.id} className={styles.effectCard}>
          {item.meta && <p className={styles.cardMeta}>{item.meta}</p>}
          <h3>{item.title}</h3>
          <p>{item.detail}</p>
        </article>
      ))}
    </div>
  );
}

interface ScreenshotGalleryProps {
  screens: readonly ProductScreen[];
  label: string;
}

/** Real product screens from the public Wenari store artwork. */
export function ScreenshotGallery({ screens, label }: ScreenshotGalleryProps) {
  return (
    <div className={styles.screens} role="group" aria-label={label}>
      {screens.map((screen) => (
        <figure key={screen.id} className={styles.screen}>
          <img
            src={screen.src}
            width={screen.width}
            height={screen.height}
            alt={`${screen.title} — ${screen.caption}`}
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            <strong>{screen.title}</strong>
            <span>{screen.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

interface PullQuoteProps {
  quote: string;
  source: string;
}

export function PullQuote({ quote, source }: PullQuoteProps) {
  return (
    <figure className={styles.quote}>
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <figcaption>{source}</figcaption>
    </figure>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <aside className={styles.note}>{children}</aside>;
}

export function StackList({ items, label }: { items: readonly string[]; label: string }) {
  return <TagList items={items} label={label} className={styles.stack} />;
}

export function DetailList({ children }: { children: ReactNode }) {
  return <ul className={styles.bullets}>{children}</ul>;
}
