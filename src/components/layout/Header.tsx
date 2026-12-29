import { Link } from 'react-router-dom';
import { profile } from '../../content/profile';
import { AppLink } from '../ui/Link';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link className={styles.wordmark} to="/" aria-label={`${profile.name}, home`}>
          {profile.name}
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <AppLink className={styles.navLink} to="/#work">
            Work
          </AppLink>
          <AppLink className={styles.navLink} to="/#about">
            About
          </AppLink>
          <AppLink className={styles.navLink} to={profile.cvHref}>
            CV
          </AppLink>
          <a className={styles.navLink} href={`mailto:${profile.email}`}>
            Email
          </a>
        </nav>
      </div>
    </header>
  );
}
