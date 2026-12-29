import { m } from 'motion/react';
import { Reveal } from '../../../components/ui/Reveal';
import { principles } from '../../../content/principles';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './PhilosophySection.module.css';

export function PhilosophySection() {
  return (
    <section id="philosophy" className={styles.section} aria-labelledby="philosophy-title">
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.aside}>
            <p className="eyebrow">03 · How I think</p>
            <h2 id="philosophy-title" className="display">
              Engineering judgment before syntax.
            </h2>
            <p className={cx('body', styles.lede)}>
              Software is a series of trade-offs made under uncertainty. These six habits shape how
              I choose what to build — and what not to.
            </p>
          </Reveal>

          <m.ol
            className={styles.list}
            variants={staggerContainer(0.07, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {principles.map((principle, index) => (
              <m.li key={principle.id} className={styles.item} variants={fadeUpItem}>
                <span className={cx(styles.num, 'num')} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className={styles.content}>
                  <h3 className={styles.principle}>{principle.title}</h3>
                  <p className={styles.example}>
                    <span className={styles.exampleLabel}>In practice</span>
                    {principle.example}
                  </p>
                </div>
              </m.li>
            ))}
          </m.ol>
        </div>
      </div>
    </section>
  );
}
