import type { ReactNode } from 'react';
import { AppLink } from '../../../components/ui/Link';
import type { PortfolioProject } from '../../../content/portfolio';
import styles from './PortfolioProjectSection.module.css';

interface PortfolioProjectSectionProps {
  project: PortfolioProject;
  layout?: 'copy-first' | 'image-first';
  featured?: boolean;
  children?: ReactNode;
}

export function PortfolioProjectSection({
  project,
  layout = 'copy-first',
  featured = false,
  children,
}: PortfolioProjectSectionProps) {
  const imageSizes = featured
    ? '(max-width: 760px) calc(100vw - 40px), 58vw'
    : '(max-width: 760px) calc(100vw - 40px), 48vw';

  return (
    <section
      id={project.id}
      className={`${styles.section} ${featured ? styles.featured : ''} ${layout === 'image-first' ? styles.imageFirst : ''}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id={`${project.id}-title`} className={styles.title}>
            {project.title}
          </h2>

          <div className={styles.statements}>
            <p>
              <span className={styles.label}>Problem</span>
              {project.problem}
            </p>
            <p>
              <span className={styles.label}>What I did</span>
              {project.work}
            </p>
          </div>

          <p className={styles.result}>
            <span className={styles.label}>Key result</span>
            <strong>{project.result}</strong>
          </p>

          <ul className={styles.bullets}>
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <nav className={styles.links} aria-label={`${project.title} proof links`}>
            {project.links.map((link) => (
              <AppLink
                key={link.label}
                to={link.href}
                download={link.download}
                className={styles.link}
              >
                {link.label}
                {link.external && <span aria-hidden="true"> ↗</span>}
              </AppLink>
            ))}
          </nav>
        </div>

        <figure className={styles.visual}>
          <img
            src={project.image.src}
            srcSet={project.image.srcSet}
            sizes={imageSizes}
            width={project.image.width}
            height={project.image.height}
            alt={project.image.alt}
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
          />
          {project.image.caption && <figcaption>{project.image.caption}</figcaption>}
        </figure>
        {children && <div className={styles.children}>{children}</div>}
      </div>
    </section>
  );
}
