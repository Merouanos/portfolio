import { m } from 'motion/react';
import { Badge } from '../../../components/ui/Badge';
import { ButtonLink } from '../../../components/ui/Button';
import { Disclosure } from '../../../components/ui/Disclosure';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { wenariProject } from '../../../content/projects';
import { VIEWPORT, revealVariants } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import { DisclosureFlow } from './DisclosureFlow';
import styles from './SelectedWork.module.css';

export function WenariFeatureCard() {
  const project = wenariProject;
  const playLink = project.externalLinks[0];

  return (
    <m.article
      className={cx(styles.card, styles.wenari)}
      variants={revealVariants(0)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      aria-labelledby="project-wenari-title"
    >
      <div className={styles.intro}>
        <div className={styles.metaRow}>
          <Badge tone="primary">{project.category}</Badge>
          <span className={cx(styles.metaText, 'num')}>{project.timeline}</span>
        </div>
        <h3 id="project-wenari-title" className={cx('headline', styles.cardTitle, styles.titleXl)}>
          {project.name}
        </h3>
        <p className={styles.role}>{project.role}</p>
        <p className={styles.summary}>{project.summary}</p>
      </div>

      <div className={styles.visual}>
        <figure className={cx(styles.media, styles.ratio43)}>
          <img
            src={project.image.src}
            srcSet={project.image.srcSet}
            sizes="(max-width: 900px) 92vw, 44vw"
            width={project.image.width}
            height={project.image.height}
            alt={project.image.alt}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <p className={styles.visualMeta}>
          <span>{project.stackLabel}</span>
          <span className={styles.visualStatus}>{project.statusLabel}</span>
        </p>
      </div>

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
          {playLink && (
            <AppLink to={playLink.href} className={cx(styles.textLink, styles.textLinkMuted)}>
              {playLink.label}
              <Icon name="external" size={15} />
            </AppLink>
          )}
        </div>
      </div>
    </m.article>
  );
}
