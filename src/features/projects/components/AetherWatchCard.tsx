import { m } from 'motion/react';
import { Badge } from '../../../components/ui/Badge';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { aetherWatchProject } from '../../../content/projects';
import { VIEWPORT, revealVariants } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './SelectedWork.module.css';

export function AetherWatchCard() {
  const project = aetherWatchProject;

  return (
    <m.article
      className={cx(styles.card, styles.compactCard)}
      variants={revealVariants(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      aria-labelledby="project-aetherwatch-title"
    >
      <figure className={cx(styles.media, styles.ratio169)}>
        <img
          src={project.image.src}
          srcSet={project.image.srcSet}
          sizes="(max-width: 900px) 92vw, 38vw"
          width={project.image.width}
          height={project.image.height}
          alt={project.image.alt}
          loading="lazy"
          decoding="async"
        />
      </figure>

      <div className={styles.intro}>
        <div className={styles.metaRow}>
          <Badge tone="outline">{project.category}</Badge>
          <span className={cx(styles.metaText, 'num')}>Selected project</span>
        </div>
        <h3 id="project-aetherwatch-title" className={cx('headline', styles.cardTitle)}>
          {project.name}
        </h3>
        <p className={cx(styles.role, styles.roleMuted)}>{project.role}</p>
        <p className={styles.summary}>{project.summary}</p>
      </div>

      <div className={styles.body}>
        <ul className={styles.points}>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className={styles.visualNote}>{project.stackLabel}</p>
      </div>

      <div className={styles.footer}>
        {project.externalLinks.map((link) => (
          <AppLink
            key={link.label}
            to={link.href}
            className={cx(styles.textLink, styles.textLinkMuted)}
          >
            {link.label}
            <Icon name="arrow-up-right" size={15} />
          </AppLink>
        ))}
      </div>
    </m.article>
  );
}
