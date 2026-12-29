import { AppLink } from '../../components/ui/Link';
import { getPortfolioProject } from '../../content/portfolio';
import { CaseStudyShell } from '../work/CaseStudyShell';
import styles from './CaseStudyDetails.module.css';

const project = getPortfolioProject('occibo');

export function OcciboCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/work/occibo"
      seoTitle="Occibo — smaller book export archives"
      seoDescription="Full-stack work at IndieKidz: smaller asset export archives, verified deletion jobs, account recovery and Grafana monitoring."
      projectRole="Full-Stack Developer Intern · IndieKidz GmbH"
      timeline="11 September–10 December 2026 · part-time, up to 20 h/week"
    >
      <section className={styles.detailSection}>
        <h2>Asset exports</h2>
        <p>
          Image compression brought the generated asset ZIP from about 860 MB to about 150 MB,
          reducing the download by roughly 83%.
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>Safer deletion</h2>
        <p>
          Book deletion runs as a background job. It archives the files, verifies the archive, and
          removes originals only after verification. Failed steps can retry instead of leaving a
          book half-deleted.
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>Production work</h2>
        <ul>
          <li>Set up Grafana monitoring to replace manual log checks.</li>
          <li>Implemented Google OAuth, email confirmation and password recovery.</li>
          <li>Configured production environments and maintained CI/CD delivery.</li>
          <li>Worked with engineering, UI/UX and QA on product defects and releases.</li>
        </ul>
        <p>
          The public Occibo site describes the product as in development or internal testing. This
          case study is about my engineering work and does not claim a general public release.
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>Employment record</h2>
        <p>
          The internship certificate records my role and dates with IndieKidz GmbH.
        </p>
        <p>
          <AppLink to="/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf">
            Open the internship certificate
          </AppLink>
        </p>
      </section>
    </CaseStudyShell>
  );
}
