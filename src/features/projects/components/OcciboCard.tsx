import { m } from 'motion/react';
import { Badge } from '../../../components/ui/Badge';
import { ButtonLink } from '../../../components/ui/Button';
import { Disclosure } from '../../../components/ui/Disclosure';
import { occiboProject } from '../../../content/projects';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { VIEWPORT, revealVariants } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import { DisclosureFlow } from './DisclosureFlow';
import styles from './SelectedWork.module.css';

const REDUCED_FILL = '17.5%';

export function OcciboCard() {
  const project = occiboProject;
  const image = project.image;
  const reduceMotion = useReducedMotion();
  const compressionMetric = project.metrics[0];

  return (
    <m.article
      className={cx(styles.card, styles.occibo)}
      variants={revealVariants(0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      aria-labelledby="project-occibo-title"
    >
      <div className={styles.intro}>
        <div className={styles.metaRow}>
          <Badge tone="primary">{project.category}</Badge>
          <span className={cx(styles.metaText, 'num')}>{project.timeline}</span>
        </div>
        <h3 id="project-occibo-title" className={cx('headline', styles.cardTitle)}>
          {project.name}
        </h3>
        <p className={cx(styles.role, styles.roleMuted)}>{project.role}</p>
        <p className={styles.summary}>{project.summary}</p>
      </div>

      <div className={styles.visual}>
        {image && (
          <figure className={cx(styles.media, styles.ratio32)}>
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(max-width: 900px) 92vw, 38vw"
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
            />
          </figure>
        )}
        {project.imageNote && <p className={styles.visualNote}>{project.imageNote}</p>}
      </div>

      <div className={styles.body}>
        {compressionMetric && (
          <div className={styles.zipBand}>
            <div className={styles.zipTop}>
              <div>
                <span className={styles.zipKicker}>Asset export ZIP</span>
                <p className={cx(styles.zipValue, 'num')}>~860 MB → ~150 MB</p>
              </div>
              <Badge tone="sage">{compressionMetric.value} reduction</Badge>
            </div>
            <div className={styles.compareTrack} aria-hidden="true">
              {reduceMotion ? (
                <span className={styles.compareFill} style={{ width: REDUCED_FILL }} />
              ) : (
                <m.span
                  className={styles.compareFill}
                  initial={{ width: '100%' }}
                  whileInView={{ width: REDUCED_FILL }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.9, ease: [0.2, 0, 0, 1], delay: 0.2 }}
                />
              )}
            </div>
            <p className={styles.compareLegend}>
              <span>Compressed archive ≈ 150 MB</span>
              <span className="num">≈ 17% of the original ~860 MB</span>
            </p>
          </div>
        )}

        <ul className={styles.pointsTwo}>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        {project.disclosure && (
          <Disclosure label={project.disclosure.label}>
            <DisclosureFlow
              title={project.disclosure.title}
              steps={project.disclosure.flow}
              body={project.disclosure.body}
            />
          </Disclosure>
        )}

        <div className={styles.footer}>
          <ButtonLink
            to={project.caseStudy.href}
            variant="link"
            iconEnd="arrow-right"
            className={styles.caseLink}
          >
            {project.caseStudy.label}
          </ButtonLink>
        </div>
      </div>
    </m.article>
  );
}
