import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { Reveal } from '../../../components/ui/Reveal';
import { freelanceWork } from '../../../content/projects';
import { cx } from '../../../lib/utils/cx';
import styles from './SelectedWork.module.css';

export function OtherWorkStrip() {
  return (
    <Reveal className={cx(styles.card, styles.other)}>
      <div className={styles.otherMain}>
        <p className="eyebrow">Other work · Freelance delivery</p>
        <h3 className={cx('headline', styles.otherTitle)}>{freelanceWork.title}</h3>
        <p className={styles.otherDesc}>{freelanceWork.description}</p>
        <div className={styles.otherLinks}>
          {freelanceWork.links.map((link) => (
            <AppLink key={link.label} to={link.href} className={styles.textLink}>
              {link.label}
              <Icon name="arrow-up-right" size={15} />
            </AppLink>
          ))}
          <AppLink to="/#contact" className={cx(styles.textLink, styles.textLinkMuted)}>
            Need something similar? Let’s talk
            <Icon name="arrow-right" size={15} />
          </AppLink>
        </div>
      </div>

      <div className={styles.otherSide}>
        <ul className={styles.scores} aria-label="Lighthouse scores across four categories">
          {freelanceWork.metrics.map((metric) => (
            <li key={metric.label} className={styles.score}>
              <span className={cx(styles.scoreValue, 'num')}>{metric.value}</span>
              <span className={styles.scoreLabel}>{metric.label}</span>
            </li>
          ))}
        </ul>
        <p className={styles.scoreNote}>
          Lighthouse · 100/100 across all four categories, recorded in the project README.
        </p>
      </div>
    </Reveal>
  );
}
