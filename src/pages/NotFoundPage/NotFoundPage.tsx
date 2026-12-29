import { Link } from 'react-router-dom';
import { Seo } from '../../lib/seo/Seo';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you were looking for isn’t in Merouane Belmokhtar’s portfolio."
        path="/404"
        noIndex
      />
      <section className={styles.section} aria-labelledby="notfound-title">
        <div className={`container ${styles.inner}`}>
          <p className={styles.code}>404</p>
          <h1 id="notfound-title">
            This page is not here.
          </h1>
          <p className={styles.lede}>
            The address may have changed. You can return to the work or get in touch.
          </p>
          <div className={styles.actions}>
            <Link to="/">Back to the homepage</Link>
            <Link to="/#work">See my work</Link>
            <Link to="/#contact">Email me</Link>
          </div>
        </div>
      </section>
    </>
  );
}
