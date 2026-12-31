import { AppLink } from '../../components/ui/Link';
import { CopyAddress } from '../../features/contact';
import { ExperienceSnapshot } from '../../features/experience/components/ExperienceSnapshot';
import { PortfolioProjectSection } from '../../features/projects/components/PortfolioProjectSection';
import { OcciboSizeComparison } from '../../features/projects/components/OcciboSizeComparison';
import { WenariTrace } from '../../features/projects/components/WenariTrace';
import { WhatPeopleSay } from '../../features/recommendations/components/WhatPeopleSay';
import { alsoBuilt, heroCopy, portfolioProjects } from '../../content/portfolio';
import { highlights, profile, socials } from '../../content/profile';
import { Seo } from '../../lib/seo/Seo';
import { AboutFaq } from './AboutFaq';
import styles from './HomePage.module.css';

const projectById = (id: (typeof portfolioProjects)[number]['id']) => {
  const project = portfolioProjects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing portfolio project: ${id}`);
  return project;
};

const heroTitleParts = heroCopy.title.split('full-stack');

export default function HomePage() {
  return (
    <>
      <Seo path="/" />

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.role}>{profile.role}</p>
            <h1 id="hero-title" className={styles.heroTitle}>
              {heroTitleParts[0]}
              <span className={styles.nowrap}>full-stack</span>
              {heroTitleParts[1] ?? ''}
            </h1>
            <p className={styles.heroIntro}>{heroCopy.support}</p>
            <p className={styles.heroStatus}>{heroCopy.status}</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryAction} href={`mailto:${profile.email}`}>
                Email me
              </a>
              <AppLink className={styles.secondaryAction} to="/#work">
                See my work
              </AppLink>
              <AppLink
                className={styles.secondaryAction}
                to={profile.cvHref}
                download="Merouane-Belmokhtar-CV.pdf"
              >
                Download CV
              </AppLink>
            </div>
            <a className={styles.heroEmail} href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>

          <aside className={styles.heroAside} aria-labelledby="hero-outcomes-title">
            <h2 id="hero-outcomes-title" className={styles.outcomesTitle}>
              Selected outcomes
            </h2>
            <ul className={styles.outcomeList}>
              {highlights.map((item) => (
                <li key={item.href}>
                  <AppLink to={item.href} className={styles.outcomeLink}>
                    <span className={styles.outcomeKicker}>{item.kicker}</span>
                    <span className={styles.outcomeText}>{item.text}</span>
                  </AppLink>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div id="work" className={styles.work}>
        <PortfolioProjectSection project={projectById('wenari')} featured>
          <WenariTrace />
        </PortfolioProjectSection>
        <PortfolioProjectSection project={projectById('occibo')} layout="image-first">
          <OcciboSizeComparison />
        </PortfolioProjectSection>
        <PortfolioProjectSection project={projectById('climatecraft')} />
        <PortfolioProjectSection project={projectById('yak')} layout="image-first" />

        <section className={styles.alsoBuilt} aria-labelledby="also-built-title">
          <div className="container">
            <h2 id="also-built-title">Also built</h2>
            <ul className={styles.alsoBuiltList}>
              {alsoBuilt.map((item) => (
                <li className={styles.alsoBuiltItem} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className={styles.alsoBuiltLinks}>
                    {item.links.map((link) => (
                      <AppLink key={link.label} to={link.href}>
                        {link.label}
                        {link.external && <span aria-hidden="true"> ↗</span>}
                      </AppLink>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <ExperienceSnapshot />

      <WhatPeopleSay />

      <AboutFaq />

      <section className={styles.contactSection} id="contact" aria-labelledby="contact-title">
        <div className={`container ${styles.contact}`}>
          <div className={styles.contactTop}>
            <h2 id="contact-title">Want to work together?</h2>
            <p>Based in Blida (UTC+1). Open to remote roles and B2B contracts.</p>
          </div>
          <div className={styles.contactActions}>
            <a className={styles.primaryAction} href={`mailto:${profile.email}`}>
              Email me
            </a>
            <CopyAddress />
          </div>
          <div className={styles.contactMeta}>
            <AppLink className={styles.contactMetaLink} to={profile.phoneHref}>
              Call {profile.phone}
            </AppLink>
            <AppLink
              className={styles.contactMetaLink}
              to={profile.cvHref}
              download="Merouane-Belmokhtar-CV.pdf"
            >
              Download CV (PDF)
            </AppLink>
          </div>
          <nav className={styles.contactProfiles} aria-label="Profiles">
            {socials.map((social) => (
              <AppLink key={social.label} to={social.href}>
                {social.label}
                <span aria-hidden="true"> ↗</span>
              </AppLink>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
