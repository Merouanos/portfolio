import { wenariTraceSteps } from '../../../content/portfolio';
import styles from './WenariTrace.module.css';

export function WenariTrace() {
  return (
    <section className={styles.trace} aria-labelledby="wenari-trace-title">
      <div className={styles.heading}>
        <h3 id="wenari-trace-title">One expense, from entry to ledger</h3>
        <p>Product artwork and documented architecture, in one static four-step trace.</p>
      </div>

      <ol className={styles.steps}>
        {wenariTraceSteps.map((step) => (
          <li className={styles.step} key={step.number}>
            <details open>
              <summary>
                <span className={styles.stepNumber}>{step.number}</span>
                <span className={styles.stepTitle}>{step.title}</span>
              </summary>
              <div className={styles.stepBody}>
                <p className={styles.summary}>{step.summary}</p>
                <p className={styles.detail}>{step.detail}</p>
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
            </details>
          </li>
        ))}
      </ol>
      <p className={styles.sourceNote}>
        Product artwork is from the public listing. API and storage steps summarize the documented
        architecture; this workspace does not contain Wenari’s app source.
      </p>
    </section>
  );
}
