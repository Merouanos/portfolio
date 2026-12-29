import { AlgerianFlag } from '../../../components/ui/AlgerianFlag';
import { Badge } from '../../../components/ui/Badge';
import { ButtonLink } from '../../../components/ui/Button';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { highlights, profile } from '../../../content/profile';
import { cx } from '../../../lib/utils/cx';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={cx('container', styles.inner)}>
        <div className={styles.copy}>
          <p className={cx('eyebrow', styles.eyebrow)}>{profile.heroEyebrow}</p>
          <h1 id="hero-title" className={cx('display-xl', styles.title)}>
            {profile.heroTitle}
          </h1>
          <p className={cx('lead', styles.intro)}>{profile.heroIntro}</p>

          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <AlgerianFlag className={styles.flag} decorative />
              <span>{profile.location.label} · {profile.location.utcOffset}</span>
            </span>
            <Badge tone="sage" dot className={styles.availability}>
              {profile.availability}
            </Badge>
          </div>

          <p className={styles.stack}>
            <span className={styles.stackLabel}>Core stack</span>
            <span>TypeScript · React · React Native · Node.js · PostgreSQL</span>
          </p>

          <div className={styles.actions}>
            <ButtonLink to="/#work" size="lg" variant="primary" iconEnd="arrow-down">
              Selected work
            </ButtonLink>
            <ButtonLink to="/#contact" size="lg" variant="secondary">
              Let’s talk
            </ButtonLink>
            <ButtonLink
              to={profile.cvHref}
              size="md"
              variant="link"
              iconStart="download"
              download="Merouane-Belmokhtar-CV.pdf"
            >
              Download CV
            </ButtonLink>
          </div>

          <ul className={styles.proof} aria-label="Selected proof points">
            {highlights.map((item) => (
              <li key={item.kicker}>
                <AppLink to={item.href} className={styles.proofLink}>
                  <span className={styles.proofKicker}>{item.kicker}</span>
                  <span className={styles.proofText}>
                    {item.text}
                    <Icon name="arrow-up-right" size={14} />
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>

        <figure className={styles.visual}>
          <div className={styles.visualFrame}>
            <img
              className={styles.visualImage}
              src="/images/wenari-wide-1280.webp"
              srcSet="/images/wenari-wide-800.webp 800w, /images/wenari-wide-1024.webp 1024w, /images/wenari-wide-1280.webp 1280w"
              sizes="(max-width: 900px) 92vw, 42vw"
              width={1280}
              height={720}
              alt="Wenari store artwork showing the home and spending screens side by side."
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption className={styles.visualCaption}>
            <span>
              <span className={styles.visualIndex}>01 /</span> Wenari · solo-built, publicly released
            </span>
            <AppLink to="/work/wenari" className={styles.visualLink}>
              Case study <Icon name="arrow-right" size={15} />
            </AppLink>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
