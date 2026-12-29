import { AppLink } from '../../../components/ui/Link';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { TagList } from '../../../components/ui/Tag';
import { coreStack } from '../../../content/capabilities';
import { experience, experienceIntro, experienceNote } from '../../../content/experience';
import { profile } from '../../../content/profile';
import { cx } from '../../../lib/utils/cx';
import styles from './ExperienceSnapshot.module.css';

/** Compact recruiter-facing timeline: roles, context and the core stack in one scan. */
export function ExperienceSnapshot() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-snapshot-title">
      <div className="container">
        <SectionHeading
          id="experience-snapshot-title"
          eyebrow="Experience"
          title="Experience at a glance"
          lede={experienceIntro}
        />

        <ol className={styles.ledger}>
          {experience.map((entry) => (
            <li key={entry.id} className={styles.item}>
              <p className={cx(styles.period, 'num')}>{entry.period}</p>
              <div className={styles.identity}>
                <h3 className={styles.role}>{entry.role}</h3>
                <p className={styles.org}>
                  <span className={styles.orgName}>{entry.org}</span>
                  <span> · {entry.orgNote}</span>
                </p>
              </div>
              {entry.tags && (
                <TagList
                  items={entry.tags}
                  label={`${entry.role} skills`}
                  className={styles.tags}
                />
              )}
            </li>
          ))}
        </ol>

        <div className={styles.footer}>
          <div className={styles.footerText}>
            <p className={styles.stack}>
              <span className={styles.stackLabel}>Core stack:</span> {coreStack.join(' · ')}
            </p>
            <p className={styles.note}>{experienceNote}</p>
          </div>
          <AppLink
            className={styles.cvLink}
            to={profile.cvHref}
            download="Merouane-Belmokhtar-CV.pdf"
          >
            CV (PDF)
            <span aria-hidden="true"> ↓</span>
          </AppLink>
        </div>
      </div>
    </section>
  );
}
