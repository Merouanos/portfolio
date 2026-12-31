import { Link } from 'react-router-dom';
import { profile, socials } from '../../content/profile';
import { AppLink } from '../ui/Link';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.role}>© 2026 · {profile.role}</p>
        </div>

        <nav className={styles.profiles} aria-label="Contact and profiles">
          {socials.map((social) => (
            <AppLink key={social.label} to={social.href} className={styles.link}>
              {social.label}
            </AppLink>
          ))}
          <a className={styles.link} href={`mailto:${profile.email}`}>
            Email
          </a>
          <a className={styles.link} href={profile.phoneHref}>
            Call {profile.phone}
          </a>
        </nav>

        <Link to="#top" className={styles.topLink}>
          Back to top
        </Link>
      </div>
    </footer>
  );
}
