import { AlgerianFlag } from '../../../components/ui/AlgerianFlag';
import { Badge } from '../../../components/ui/Badge';
import { ButtonLink } from '../../../components/ui/Button';
import { AppLink } from '../../../components/ui/Link';
import { highlights, profile } from '../../../content/profile';
import { cx } from '../../../lib/utils/cx';
import { HeroArtifact } from './HeroArtifact';
import { InterestExplorer } from './InterestExplorer';
import styles from './HeroSection.module.css';

/**
 * Hero entrance is choreographed with CSS animations (not Motion) so above-the-fold
 * content paints immediately from the document stylesheet — independent of any
 * asynchronously loaded animation runtime.
 */
export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={cx('container', styles.inner)}>
        <div className={styles.copy}>
          <div className={cx(styles.metaRow, styles.animRise)} style={{ animationDelay: '20ms' }}>
            <span className="eyebrow">{profile.heroEyebrow}</span>
            <span className={styles.metaItem}>
              <AlgerianFlag className={styles.flag} decorative />
              <span>Blida, Algeria · CET (UTC+1)</span>
            </span>
            <Badge tone="sage" dot pulse>
              Open to remote roles &amp; B2B contracts
            </Badge>
          </div>

          <h1 id="hero-title" className={cx('display-xl', styles.title)} aria-label={profile.heroTitle}>
            {profile.heroTitleLines.map((line, index) => (
              <span key={line} className={styles.titleLine}>
                <span
                  className={styles.titleLineInner}
                  style={{ animationDelay: `${80 + index * 75}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            className={cx('lead', styles.intro, styles.animRise)}
            style={{ animationDelay: '340ms' }}
          >
            {profile.heroIntro}
          </p>

          <div className={cx(styles.actions, styles.animRise)} style={{ animationDelay: '420ms' }}>
            <ButtonLink to="/#work" size="lg" variant="primary" iconEnd="arrow-down">
              Explore my work
            </ButtonLink>
            <ButtonLink to="/#contact" size="lg" variant="secondary">
              Get in touch
            </ButtonLink>
            <ButtonLink
              to={profile.cvHref}
              size="md"
              variant="link"
              iconStart="download"
              download="Merouane-Belmokhtar-CV.pdf"
            >
              Download CV (PDF)
            </ButtonLink>
          </div>

          <ul className={styles.proof} aria-label="Selected proof points">
            {highlights.map((item, index) => (
              <li
                key={item.kicker}
                className={styles.animRise}
                style={{ animationDelay: `${500 + index * 70}ms` }}
              >
                <AppLink to={item.href} className={styles.proofCard}>
                  <span className={styles.proofKicker}>{item.kicker}</span>
                  <span className={styles.proofText}>{item.text}</span>
                </AppLink>
              </li>
            ))}
          </ul>

          <div
            className={cx(styles.animRise, styles.explorerWrap)}
            style={{ animationDelay: '660ms' }}
          >
            <InterestExplorer />
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualIn} style={{ animationDelay: '120ms' }}>
            <HeroArtifact />
          </div>

          <blockquote
            className={cx(styles.quote, styles.animFade)}
            style={{ animationDelay: '480ms' }}
          >
            <p>“{profile.quote}”</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
