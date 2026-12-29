import { AlgerianFlag } from '../../../components/ui/AlgerianFlag';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { profile, socials } from '../../../content/profile';
import { useLocalTime } from '../../../hooks/useLocalTime';
import { cx } from '../../../lib/utils/cx';
import { CopyEmailButton } from './CopyEmailButton';
import styles from './ContactSection.module.css';

export function ContactSection() {
  const localTime = useLocalTime(profile.location.timeZone);

  return (
    <section
      id="contact"
      className={cx('theme-inverse', styles.section)}
      aria-labelledby="contact-title"
    >
      <div className={cx('container', styles.grid)}>
        <div className={styles.copy}>
          <p className="eyebrow eyebrow--inverse">Contact · Remote &amp; European collaboration</p>
          <h2 id="contact-title" className={cx('display', styles.title)}>
            {profile.contactHeadline}
          </h2>
          <p className={styles.body}>{profile.contactBody}</p>
          <ul className={styles.facts}>
            <li className={styles.fact}>
              <AlgerianFlag className={styles.flag} decorative />
              <span>
                Blida, Algeria · <span className={cx('num', styles.time)}>{localTime}</span> CET
                (UTC+1)
              </span>
            </li>
            <li className={styles.fact}>
              <Icon name="clock" size={16} className={styles.factIcon} />
              <span>
                Open to remote full-stack roles, B2B contracts and thoughtful product collaborations
              </span>
            </li>
          </ul>
        </div>

        <div className={styles.panel}>
          <CopyEmailButton email={profile.email} />

          <ul className={styles.socialGrid} aria-label="Find me online">
            {socials.map((social) => (
              <li key={social.label}>
                <AppLink to={social.href} className={styles.socialLink}>
                  <span>{social.label}</span>
                  <Icon name="arrow-up-right" size={16} />
                </AppLink>
              </li>
            ))}
          </ul>

          <div className={styles.secondaryRow}>
            <AppLink to={profile.phoneHref} className={styles.secondaryLink}>
              <Icon name="phone" size={16} />
              {profile.phone}
            </AppLink>
            <AppLink to={profile.cvHref} className={styles.secondaryLink}>
              <Icon name="document" size={16} />
              View CV (PDF)
            </AppLink>
            <AppLink
              to={profile.cvHref}
              download="Merouane-Belmokhtar-CV.pdf"
              className={styles.secondaryLink}
            >
              <Icon name="download" size={16} />
              Download CV
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
