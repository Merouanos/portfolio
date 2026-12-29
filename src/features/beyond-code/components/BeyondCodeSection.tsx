import { m } from 'motion/react';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { beyondCodeCards, beyondCodeIntro, languages } from '../../../content/beyondCode';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './BeyondCodeSection.module.css';

const volunteeringStats = [
  { value: '40+', label: 'hours mentored' },
  { value: '3', label: 'Ukrainian students' },
  { value: '20+', label: 'conversation sessions' },
];

const domains = ['Climate systems', 'Personal finance', 'Language & mentoring'];

export function BeyondCodeSection() {
  return (
    <section id="beyond-code" className={styles.section} aria-labelledby="beyond-code-title">
      <div className="container">
        <SectionHeading
          id="beyond-code-title"
          eyebrow="06 · Beyond code"
          title="Human perspective, curiosity, and meaningful contribution."
          lede={beyondCodeIntro}
        />

        <m.div
          className={styles.grid}
          variants={staggerContainer(0.09, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {beyondCodeCards.map((card) => (
            <m.article
              key={card.id}
              className={cx(styles.card, card.tone === 'sage' && styles.sage)}
              variants={fadeUpItem}
            >
              <p className={styles.kicker}>{card.kicker}</p>
              <h3 className={styles.title}>{card.title}</h3>
              <p className={styles.body}>{card.body}</p>

              {card.testimonial && (
                <blockquote className={styles.testimonial}>
                  <p className={styles.testimonialQuote}>“{card.testimonial.quote}”</p>
                  <footer className={styles.testimonialSource}>
                    {card.testimonial.author} · {card.testimonial.role}
                  </footer>
                </blockquote>
              )}

              {card.id === 'engin' && (
                <ul className={styles.stats} aria-label="ENGin volunteering at a glance">
                  {volunteeringStats.map((stat) => (
                    <li key={stat.label} className={styles.stat}>
                      <span className={cx(styles.statValue, 'num')}>{stat.value}</span>
                      <span className={styles.statLabel}>{stat.label}</span>
                    </li>
                  ))}
                </ul>
              )}

              {card.id === 'meaningful-tech' && (
                <ul className={styles.domains} aria-label="Domains of interest">
                  {domains.map((domain) => (
                    <li key={domain} className={styles.domain}>
                      {domain}
                    </li>
                  ))}
                </ul>
              )}

              {card.id === 'curiosity' && (
                <ul className={styles.languages} aria-label="Spoken languages (CEFR)">
                  {languages.map((language) => (
                    <li key={language.name} className={styles.langRow}>
                      <span className={styles.langName}>{language.name}</span>
                      {language.note && <span className={styles.langNote}>{language.note}</span>}
                      <span className={cx(styles.langLevel, 'num')}>{language.level}</span>
                    </li>
                  ))}
                </ul>
              )}
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  );
}
