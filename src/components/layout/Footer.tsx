import { sectionNav } from '../../content/navigation';
import { documents } from '../../content/documents';
import { profile, socials } from '../../content/profile';
import { useLocalTime } from '../../hooks/useLocalTime';
import { cx } from '../../lib/utils/cx';
import { AlgerianFlag } from '../ui/AlgerianFlag';
import { Icon } from '../ui/Icon';
import { AppLink } from '../ui/Link';
import styles from './Footer.module.css';

export function Footer() {
  const localTime = useLocalTime(profile.location.timeZone);
  const cv = documents.find((doc) => doc.id === 'cv');

  return (
    <footer className={styles.footer} aria-label="Site footer">
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <p className={styles.name}>Merouane Belmokhtar</p>
            <p className={styles.role}>Full-Stack Product Engineer · Founder of Wenari</p>
            <p className={styles.location}>
              <AlgerianFlag className={styles.flag} decorative />
              <span>
                Blida, Algeria · <span className="num">{localTime}</span> CET (UTC+1)
              </span>
            </p>
          </div>

          <nav aria-label="Footer" className={styles.cols}>
            <div>
              <p className={styles.colTitle}>Explore</p>
              <ul className={styles.colList}>
                {sectionNav.map((item) => (
                  <li key={item.id}>
                    <AppLink to={`/#${item.id}`} className={styles.colLink}>
                      {item.label}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={styles.colTitle}>Connect</p>
              <ul className={styles.colList}>
                {socials.map((social) => (
                  <li key={social.label}>
                    <AppLink to={social.href} className={styles.colLink}>
                      {social.label}
                    </AppLink>
                  </li>
                ))}
                <li>
                  <AppLink to={`mailto:${profile.email}`} className={styles.colLink}>
                    Email
                  </AppLink>
                </li>
                <li>
                  <AppLink to={profile.phoneHref} className={cx(styles.colLink, 'num')}>
                    {profile.phone}
                  </AppLink>
                </li>
              </ul>
            </div>
            <div>
              <p className={styles.colTitle}>Documents</p>
              <ul className={styles.colList}>
                {cv && (
                  <li>
                    <AppLink to={cv.fileHref} className={styles.colLink}>
                      CV (PDF)
                    </AppLink>
                  </li>
                )}
                {documents
                  .filter((doc) => doc.id !== 'cv')
                  .map((doc) => (
                    <li key={doc.id}>
                      <AppLink to={doc.fileHref} className={styles.colLink}>
                        {doc.id === 'certificate' ? 'Internship certificate' : 'Recommendation letter'}
                      </AppLink>
                    </li>
                  ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Merouane Belmokhtar · Full-Stack Product Engineer</p>
          <p className={styles.build}>{profile.footerTagline}</p>
          <AppLink to="/#top" className={styles.topLink}>
            Back to top
            <Icon name="arrow-up" size={15} />
          </AppLink>
        </div>
      </div>
    </footer>
  );
}
