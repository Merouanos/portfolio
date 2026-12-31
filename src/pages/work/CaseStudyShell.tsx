import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AppLink } from '../../components/ui/Link';
import { portfolioProjects, type PortfolioProject } from '../../content/portfolio';
import { profile, socials } from '../../content/profile';
import { CopyAddress } from '../../features/contact';
import { Seo } from '../../lib/seo/Seo';
import type { Metric } from '../../types';
import styles from './CaseStudyShell.module.css';

interface CaseStudyShellProps {
  project: PortfolioProject;
  path: string;
  projectRole: string;
  timeline: string;
  lede?: string;
  eyebrow?: string;
  metrics?: readonly Metric[];
  children: ReactNode;
}

const casePaths: Record<PortfolioProject['id'], string> = {
  wenari: '/work/wenari',
  occibo: '/work/occibo',
  climatecraft: '/work/climatecraft',
  yak: '/open-source/yak',
};

const nextMeta: Record<PortfolioProject['id'], string> = {
  wenari: 'Flagship product · Founder & solo full-stack engineer',
  occibo: 'Full-stack internship · IndieKidz GmbH · Berlin, remote',
  climatecraft: 'Climate simulation mod · Project 2042',
  yak: 'Open source · Rust & SWC · galaxuslabs/yak',
};

export function CaseStudyShell({
  project,
  path,
  projectRole,
  timeline,
  lede,
  eyebrow,
  metrics,
  children,
}: CaseStudyShellProps) {
  const currentIndex = portfolioProjects.findIndex((item) => item.id === project.id);
  const next = portfolioProjects[(currentIndex + 1) % portfolioProjects.length] ?? project;
  const proofLinks = project.links.filter((link) => link.href !== path);

  return (
    <>
      <Seo path={path} />
      <article className={styles.page}>
        <header className={`container ${styles.header}`}>
          <Link className={styles.backLink} to="/#work">
            ← Work
          </Link>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
              <h1>{project.title}</h1>
              <p className={styles.lede}>{lede ?? project.work}</p>
            </div>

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
          </div>

          {metrics && metrics.length > 0 && (
            <dl className={styles.metrics} aria-label={`${project.title} at a glance`}>
              {metrics.map((metric) => (
                <div key={metric.label} className={styles.metric}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          )}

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
          {children}

          {proofLinks.length > 0 && (
            <nav className={styles.proofLinks} aria-label={`${project.title} proof links`}>
              <h2>Proof &amp; links</h2>
              <ul>
                {proofLinks.map((link) => (
                  <li key={link.href}>
                    <AppLink to={link.href} download={link.download}>
                      {link.label}
                      {link.external && <span aria-hidden="true"> ↗</span>}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <footer className={styles.closing}>
            <div className={styles.contactCta}>
              <p className={styles.closingLabel}>Next step</p>
              <h2>Want to work together?</h2>
              <p>
                Based in Blida, Algeria (UTC+1). Open to remote roles and B2B contracts.
              </p>
              <div className={styles.closingActions}>
                <a className={styles.primaryAction} href={`mailto:${profile.email}`}>
                  Email me
                </a>
                <CopyAddress />
              </div>
              <div className={styles.closingDetails}>
                <AppLink className={styles.detailLink} to={profile.phoneHref}>
                  Call {profile.phone}
                </AppLink>
                <AppLink
                  className={styles.detailLink}
                  to={profile.cvHref}
                  download="Merouane-Belmokhtar-CV.pdf"
                >
                  Download CV (PDF)
                </AppLink>
              </div>
              <nav className={styles.socialNav} aria-label="Profiles">
                {socials.map((social) => (
                  <AppLink key={social.label} to={social.href}>
                    {social.label}
                    <span aria-hidden="true"> ↗</span>
                  </AppLink>
                ))}
              </nav>
            </div>

            <nav className={styles.nextNav} aria-label="Next case study">
              <p className={styles.nextLabel}>Next case study</p>
              <AppLink to={casePaths[next.id]} className={styles.nextLink}>
                <span className={styles.nextTitle}>{next.title}</span>
                <span className={styles.nextMeta}>{nextMeta[next.id]}</span>
                <span className={styles.nextArrow} aria-hidden="true">
                  →
                </span>
              </AppLink>
            </nav>
          </footer>
        </div>
      </article>
    </>
  );
}
