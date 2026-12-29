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
          title="Products shipped, systems hardened, and open-source internals explored."
          lede="Each project below reflects real ownership — from a solo consumer product launch to production SaaS optimisation. Deeper write-ups live on their own pages."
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
