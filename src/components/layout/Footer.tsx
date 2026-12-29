import { Link } from 'react-router-dom';
import { profile } from '../../content/profile';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>© 2026 {profile.name}</p>
        <Link to="/#top" className={styles.topLink}>
          Back to top
        </Link>
      </div>
    </footer>
  );
}
