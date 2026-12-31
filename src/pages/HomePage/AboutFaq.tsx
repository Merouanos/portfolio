import { aboutBio, recruiterFaq } from '../../content/faq';
import styles from './AboutFaq.module.css';

/** Third-person summary and recruiter FAQ, mirrored in FAQPage structured data. */
export function AboutFaq() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <p className={styles.kicker}>About</p>
          <h2 id="about-title" className={styles.title}>
            About Merouane
          </h2>
          <p className={styles.bio}>{aboutBio}</p>
        </div>

        <section className={styles.faq} id="faq" aria-labelledby="faq-title">
          <h3 id="faq-title" className={styles.faqTitle}>
            Recruiter FAQ
          </h3>
          <dl className={styles.faqList}>
            {recruiterFaq.map((item) => (
              <div className={styles.faqItem} key={item.question}>
                <dt className={styles.question}>{item.question}</dt>
                <dd className={styles.answer}>{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </section>
  );
}
