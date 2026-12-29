import { m } from 'motion/react';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { TagList } from '../../../components/ui/Tag';
import {
  education,
  experience,
  experienceIntro,
  experienceNote,
} from '../../../content/experience';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './ExperienceSection.module.css';

export function ExperienceSection() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          eyebrow="04 · Experience"
          title="Experience ledger"
          lede={experienceIntro}
        />

        <m.ol
          className={styles.ledger}
          variants={staggerContainer(0.06, 0.03)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {experience.map((entry) => (
            <m.li key={entry.id} className={styles.entry} variants={fadeUpItem}>
              <p className={cx(styles.period, 'num')}>{entry.period}</p>

              <div className={styles.identity}>
                <h3 className={styles.role}>{entry.role}</h3>
                <p className={styles.org}>{entry.org}</p>
                <p className={styles.orgNote}>{entry.orgNote}</p>
              </div>

              <div className={styles.detail}>
                <p className={styles.summary}>{entry.summary}</p>

                {entry.quote && (
                  <blockquote className={styles.quote}>
                    <p>“{entry.quote.text}”</p>
                    <footer>
                      — {entry.quote.author}, {entry.quote.role}
                    </footer>
                  </blockquote>
                )}

                {entry.tags && <TagList items={entry.tags} className={styles.tags} />}

                {entry.caseStudy && (
                  <AppLink to={entry.caseStudy.href} className={styles.caseLink}>
                    {entry.caseStudy.label}
                    <Icon name="arrow-right" size={15} />
                  </AppLink>
                )}
              </div>
            </m.li>
          ))}
        </m.ol>

        <p className={styles.footnote}>
          <Icon name="clock" size={14} className={styles.footnoteIcon} />
          <span>{experienceNote}</span>
        </p>

        <div className={styles.education}>
          <div className={styles.educationLabel}>
            <p className="eyebrow">Education</p>
            <p className={styles.educationNote}>
              Formal foundations in mathematics, computer science and engineering.
            </p>
          </div>
          <ul className={styles.educationList}>
            {education.map((item) => (
              <li key={item.id} className={styles.educationItem}>
                <p className={styles.qualification}>{item.qualification}</p>
                <p className={styles.institution}>{item.institution}</p>
                <p className={cx(styles.educationMeta, 'num')}>
                  {item.period}
                  {item.note ? ` · ${item.note}` : ''}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
