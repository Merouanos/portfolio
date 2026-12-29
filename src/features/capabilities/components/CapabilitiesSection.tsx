import { m } from 'motion/react';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { capabilitiesIntro, capabilityGroups } from '../../../content/capabilities';
import { VIEWPORT, fadeUpItem, staggerContainer } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './CapabilitiesSection.module.css';

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className={styles.section} aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHeading
          id="capabilities-title"
          eyebrow="05 · Technical capabilities"
          title="Tools & foundations"
          lede={capabilitiesIntro}
        />

        <m.div
          className={styles.matrix}
          variants={staggerContainer(0.05, 0.02)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {capabilityGroups.map((group) => (
            <m.div
              key={group.id}
              className={cx(styles.row, group.highlight && styles.rowHighlight)}
              variants={fadeUpItem}
            >
              <h3 className={styles.label}>{group.label}</h3>
              <p className={styles.items}>{group.items.join(', ')}</p>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
