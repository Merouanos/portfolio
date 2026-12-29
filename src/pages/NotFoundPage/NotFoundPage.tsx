import { ButtonLink } from '../../components/ui/Button';
import { Seo } from '../../lib/seo/Seo';
import { cx } from '../../lib/utils/cx';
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
        <div className={cx('container', styles.inner)}>
          <p className="eyebrow">Error 404</p>
          <p className={styles.code} aria-hidden="true">
            404
          </p>
          <h1 id="notfound-title" className="display">
            This page isn’t in the ledger.
          </h1>
          <p className={cx('lead', styles.lede)}>
            The address may have changed, or the page was never here. Let’s get you back to
            something useful.
          </p>
          <div className={styles.actions}>
            <ButtonLink to="/" variant="primary">
              Back to the homepage
            </ButtonLink>
            <ButtonLink to="/#work" variant="secondary">
              Browse selected work
            </ButtonLink>
            <ButtonLink to="/#contact" variant="link">
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
