import { useState } from 'react';
import { hotspots, profile } from '../../../content/profile';
import { cx } from '../../../lib/utils/cx';
import styles from './HeroArtifact.module.css';

/**
 * Annotated blueprint — four tappable markers on the hero drawing explain how Merouane
 * thinks about building software. The note panel is a polite live region so keyboard
 * and screen-reader users hear the note change when a marker is selected.
 */
export function HeroArtifact() {
  const [activeId, setActiveId] = useState<string>(hotspots[0].id);
  const active = hotspots.find((hotspot) => hotspot.id === activeId) ?? hotspots[0];

  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        <div className={styles.stage}>
          <img
            className={styles.image}
            src="/images/hero-artifact-896.webp"
            srcSet="/images/hero-artifact-560.webp 560w, /images/hero-artifact-760.webp 760w, /images/hero-artifact-896.webp 896w"
            sizes="(max-width: 480px) 74vw, (max-width: 1023px) 92vw, 40vw"
            width={896}
            height={1200}
            alt="Axonometric architectural drawing on warm paper, annotated with terracotta arcs, tracing a path from first principles to production."
            fetchPriority="high"
            decoding="async"
          />
          <div className={styles.pins} role="group" aria-label="Blueprint annotations">
            {hotspots.map((hotspot) => (
              <button
                key={hotspot.id}
                type="button"
                className={cx(styles.pin)}
                style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                aria-pressed={hotspot.id === active.id}
                aria-label={`Annotation ${hotspot.index}: ${hotspot.label}`}
                title={hotspot.label}
                onClick={() => setActiveId(hotspot.id)}
              >
                <span aria-hidden="true">{hotspot.index}</span>
              </button>
            ))}
          </div>
        </div>

        <figcaption className={styles.caption}>
          <div className={styles.captionTop}>
            <span className="mono-label">Fig. 01 — First principles to production</span>
            <span className="mono-plain num">{profile.location.coords}</span>
          </div>
          <div className={styles.note} aria-live="polite">
            <p className={styles.noteTitle}>
              <span className={cx(styles.noteIndex, 'num')}>{active.index}</span>
              <span>{active.label}</span>
            </p>
            <p className={styles.noteText}>{active.note}</p>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}
