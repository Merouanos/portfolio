import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AppLink } from '../../components/ui/Link';
import type { PortfolioProject } from '../../content/portfolio';
import { Seo } from '../../lib/seo/Seo';
import styles from './CaseStudyShell.module.css';

interface CaseStudyShellProps {
  project: PortfolioProject;
  path: string;
  seoTitle: string;
  seoDescription: string;
  projectRole: string;
  timeline: string;
  children: ReactNode;
}

export function CaseStudyShell({
  project,
  path,
  seoTitle,
  seoDescription,
  projectRole,
  timeline,
  children,
}: CaseStudyShellProps) {
  return (
    <>
      <Seo title={seoTitle} description={seoDescription} path={path} type="article" />
      <article className={styles.page}>
        <header className={`container ${styles.header}`}>
          <Link className={styles.backLink} to="/#work">
            ← Work
          </Link>
          <h1>{project.title}</h1>
          <p className={styles.lede}>{project.work}</p>
          <dl className={styles.meta}>
            <div>
              <dt>Role</dt>
              <dd>{projectRole}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{timeline}</dd>
            </div>
          </dl>
          <figure className={styles.heroImage}>
            <img
              src={project.image.src}
              srcSet={project.image.srcSet}
              sizes="(max-width: 760px) calc(100vw - 40px), 78vw"
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
              fetchPriority="high"
            />
            {project.image.caption && <figcaption>{project.image.caption}</figcaption>}
          </figure>
        </header>

        <div className={`container ${styles.body}`}>
          <section className={styles.fact}>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section className={styles.fact}>
            <h2>What I did</h2>
            <p>{project.work}</p>
          </section>
          <section className={styles.fact}>
            <h2>Key result</h2>
            <p>{project.result}</p>
          </section>
          {children}
          <nav className={styles.proofLinks} aria-label={`${project.title} proof links`}>
            <h2>Proof</h2>
            <ul>
              {project.links.map((link) => (
                <li key={link.label}>
                  <AppLink to={link.href}>
                    {link.label}
                    {link.external && <span aria-hidden="true"> ↗</span>}
                  </AppLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
    </>
  );
}
