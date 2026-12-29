import { SectionHeading } from '../../../components/ui/SectionHeading';
import { cx } from '../../../lib/utils/cx';
import { AetherWatchCard } from './AetherWatchCard';
import { ClimateCraftCard } from './ClimateCraftCard';
import { OcciboCard } from './OcciboCard';
import { OtherWorkStrip } from './OtherWorkStrip';
import { WenariFeatureCard } from './WenariFeatureCard';
import styles from './SelectedWork.module.css';

export function SelectedWorkSection() {
  return (
    <section id="work" className={cx('section', styles.section)} aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          id="work-title"
          eyebrow="01 · Selected work"
          title="Built, shipped, and kept running."
          lede="A solo product release, production engineering, and systems work with measurable outcomes. The case studies go deeper."
          wide
        />

        <div className={styles.stack}>
          <WenariFeatureCard />
          <OcciboCard />
          <div className={styles.pair}>
            <ClimateCraftCard />
            <AetherWatchCard />
          </div>
          <OtherWorkStrip />
        </div>
      </div>
    </section>
  );
}
