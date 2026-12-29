import { AppLink } from '../../components/ui/Link';
import { CopyAddress } from '../../features/contact';
import { PortfolioProjectSection } from '../../features/projects/components/PortfolioProjectSection';
import { WenariTrace } from '../../features/projects/components/WenariTrace';
import { alsoBuilt, heroCopy, portfolioProjects } from '../../content/portfolio';
import { profile } from '../../content/profile';
import { Seo } from '../../lib/seo/Seo';
import styles from './HomePage.module.css';

const projectById = (id: (typeof portfolioProjects)[number]['id']) => {
  const project = portfolioProjects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing portfolio project: ${id}`);
  return project;
};

export default function HomePage() {
  return (
    <>
      <Seo
        title="Merouane Belmokhtar — Full-Stack Product Engineer"
        description="Merouane Belmokhtar builds full-stack products and keeps them running. See Wenari, production work at IndieKidz, ClimateCraft and open pull requests to Yak."
        path="/"
        type="profile"
      />

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.role}>{profile.role}</p>
            <h1 id="hero-title" className={styles.heroTitle}>
              {heroCopy.title}
            </h1>
            <p className={styles.heroIntro}>{heroCopy.support}</p>
            <p className={styles.heroStatus}>{heroCopy.status}</p>
            <div className={styles.heroActions}>
              <AppLink className={styles.primaryAction} to="/#work">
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

          <aside className={styles.evidence} aria-labelledby="evidence-title">
            <div className={styles.evidenceHeading}>
              <h2 id="evidence-title">Work you can open</h2>
              <p>Product · production · open source</p>
            </div>
            <ul className={styles.evidenceList}>
              {portfolioProjects.map((project) => (
                <li className={styles.evidenceItem} key={project.id}>
                  <img
                    className={`${styles.evidenceImage} ${
                      project.id === 'wenari' ? styles.evidenceImageWenari : ''
                    } ${project.id === 'yak' ? styles.evidenceImageYak : ''}`}
                    src={project.image.src}
                    srcSet={project.image.srcSet}
                    sizes="(max-width: 680px) 74px, 86px"
                    width={project.image.width}
                    height={project.image.height}
                    alt={project.image.alt}
                    loading={project.id === 'wenari' ? 'eager' : 'lazy'}
                  />
                  <div className={styles.evidenceBody}>
                    <AppLink
                      className={styles.evidenceName}
                      to={project.id === 'yak' ? '/open-source/yak' : `/#${project.id}`}
                    >
                      {getEvidenceName(project.id)}
                    </AppLink>
                    <p className={styles.evidenceResult}>
                      {getEvidenceResult(project.id)}
                    </p>
                    <div className={styles.evidenceLinks}>
                      {project.links
                        .slice(0, project.id === 'wenari' || project.id === 'yak' ? 2 : 1)
                        .map((link) => (
                          <AppLink className={styles.evidenceLink} key={link.label} to={link.href}>
                            {getEvidenceLinkLabel(project.id, link.label)}
                            {link.external && <span aria-hidden="true"> ↗</span>}
                          </AppLink>
                        ))}
                    </div>
                  </div>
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
        <PortfolioProjectSection project={projectById('occibo')} layout="image-first" />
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

      <section id="about" className={styles.about} aria-labelledby="about-title">
        <div className={`container ${styles.aboutGrid}`}>
          <h2 id="about-title">About</h2>
          <p className={styles.aboutCopy}>
            I work across product, frontend, APIs and data. I built Wenari on my own and shipped
            production features with the IndieKidz team in Berlin. I’m based in Blida, Algeria,
            and open to remote roles and B2B contracts.
          </p>
        </div>

        <section
          className={`container ${styles.contact}`}
          id="contact"
          aria-labelledby="contact-title"
        >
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
        </section>
      </section>
    </>
  );
}

function getEvidenceName(id: (typeof portfolioProjects)[number]['id']): string {
  switch (id) {
    case 'wenari':
      return 'Wenari';
    case 'occibo':
      return 'Occibo / IndieKidz';
    case 'climatecraft':
      return 'ClimateCraft';
    case 'yak':
      return 'Yak';
  }
}

function getEvidenceResult(id: (typeof portfolioProjects)[number]['id']): string {
  switch (id) {
    case 'wenari':
      return 'Built solo · live on web and Google Play';
    case 'occibo':
      return 'Asset ZIPs: about 860 MB → about 150 MB';
    case 'climatecraft':
      return '400+ organic downloads · sole developer';
    case 'yak':
      return 'Two open pull requests';
  }
}

function getEvidenceLinkLabel(
  id: (typeof portfolioProjects)[number]['id'],
  label: string,
): string {
  if (id === 'yak') return label.replace(' · Open', '');
  if (id === 'occibo') return 'Case study';
  if (id === 'climatecraft') return 'CurseForge';
  return label.replace('Open the ', '').replace('View on ', '');
}
