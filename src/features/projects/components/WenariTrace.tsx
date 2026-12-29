import { useEffect, useRef, useState } from 'react';
import { wenariTraceSteps } from '../../../content/portfolio';
import styles from './WenariTrace.module.css';

export function WenariTrace() {
  const stepsRef = useRef<HTMLOListElement | null>(null);
  const [highlightedSteps, setHighlightedSteps] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const steps = stepsRef.current?.querySelectorAll<HTMLElement>('[data-trace-step]');
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (!steps?.length || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting);
        if (entering.length === 0) return;

        setHighlightedSteps((current) => {
          const next = new Set(current);
          for (const entry of entering) {
            const stepNumber = (entry.target as HTMLElement).dataset.traceStep;
            if (stepNumber) next.add(stepNumber);
            observer.unobserve(entry.target);
          }
          return next;
        });
      },
      { threshold: 0.35 },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.trace} aria-labelledby="wenari-trace-title">
      <div className={styles.heading}>
        <h3 id="wenari-trace-title">One expense, from entry to ledger</h3>
        <p>Four short steps from a new expense to a saved transaction.</p>
      </div>

      <ol className={styles.steps} ref={stepsRef}>
        {wenariTraceSteps.map((step) => (
          <li
            className={styles.step}
            data-trace-step={step.number}
            data-highlighted={highlightedSteps.has(step.number) ? 'true' : undefined}
            key={step.number}
          >
            <div className={styles.stepBody}>
              <div className={styles.stepHeading}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h4 className={styles.stepTitle}>{step.title}</h4>
              </div>
              <p className={styles.summary}>{step.summary}</p>
              {step.image && (
                <figure className={styles.stepImage}>
                  <img
                    src={step.image.src}
                    width={step.image.width}
                    height={step.image.height}
                    alt={step.image.alt}
                    loading="lazy"
                  />
                </figure>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
