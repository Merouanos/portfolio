import { useEffect, useRef, useState } from 'react';
import styles from './OcciboSizeComparison.module.css';

export function OcciboSizeComparison() {
  const comparisonRef = useRef<HTMLElement | null>(null);
  const [animationReady, setAnimationReady] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const comparison = comparisonRef.current;
    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (!comparison || prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    setAnimationReady(true);
    let frameId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.unobserve(comparison);
        frameId = window.requestAnimationFrame(() => setAnimationComplete(true));
      },
      { threshold: 0.35 },
    );
    observer.observe(comparison);

    return () => {
      observer.disconnect();
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <figure
      className={styles.comparison}
      id="occibo-comparison"
      data-animation-ready={animationReady ? 'true' : undefined}
      data-animation-complete={animationComplete ? 'true' : undefined}
      ref={comparisonRef}
    >
      <figcaption>Asset ZIP size after image compression</figcaption>
      <div className={styles.rows}>
        <div className={styles.row}>
          <div className={styles.rowLabel}>
            <span>Before</span>
            <strong>860 MB</strong>
          </div>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.beforeFill} />
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.rowLabel}>
            <span>After</span>
            <strong>150 MB</strong>
          </div>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.afterFill} data-size-fill="after" />
          </div>
        </div>
      </div>
    </figure>
  );
}
