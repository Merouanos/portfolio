import { m } from 'motion/react';
import { Badge } from '../../../components/ui/Badge';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { climateCraftProject } from '../../../content/projects';
import { VIEWPORT, revealVariants } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './SelectedWork.module.css';

export function ClimateCraftCard() {
  const project = climateCraftProject;
  const image = project.image;
  const curseForge = project.externalLinks[0];

  return (
    <m.article
      className={cx(styles.card, styles.compactCard, styles.sageCard)}
      variants={revealVariants(0.05)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      aria-labelledby="project-climatecraft-title"
    >
      <div className={styles.metaRow}>
        <span className={styles.cardKicker}>Project 2042 · Climate &amp; games</span>
        <Badge tone="sage">400+ organic downloads</Badge>
      </div>

      <div className={styles.intro}>
        <h3 id="project-climatecraft-title" className={cx('headline', styles.cardTitle)}>
          {project.name}
        </h3>
        <p className={cx(styles.role, styles.roleSage)}>{project.role}</p>
        <p className={styles.summary}>{project.summary}</p>
      </div>

      {image && (
        <div className={styles.visual}>
          <figure className={cx(styles.media, styles.ratio21)}>
            <img
              src={image.src}
              srcSet={image.srcSet}
              sizes="(max-width: 900px) 92vw, 52vw"
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
            />
          </figure>
          {project.imageNote && <p className={styles.visualNote}>{project.imageNote}</p>}
        </div>
      )}

      <div className={styles.body}>
        <ul className={styles.metrics}>
          {project.metrics.map((metric) => (
            <li key={metric.label} className={styles.metricBox}>
              <span className={cx(styles.metricValue, 'num')}>{metric.value}</span>
              <span className={styles.metricLabel}>{metric.label}</span>
            </li>
          ))}
        </ul>
        <ul className={styles.points}>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>

      <div className={styles.footer}>
        <AppLink
          to={project.caseStudy.href}
          className={cx(styles.textLink, styles.textLinkSage)}
        >
          {project.caseStudy.label}
          <Icon name="arrow-right" size={16} />
        </AppLink>
        {curseForge && (
          <AppLink to={curseForge.href} className={cx(styles.textLink, styles.textLinkSage)}>
            {curseForge.label}
            <Icon name="arrow-up-right" size={15} />
          </AppLink>
        )}
      </div>
    </m.article>
  );
}
