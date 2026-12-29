import type { ReactNode } from 'react';
import type { CaseLink, Metric } from '../../types';
import { cx } from '../../lib/utils/cx';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { AppLink } from '../ui/Link';
import styles from './CaseStudyLayout.module.css';

export interface CaseStudyMeta {
  label: string;
  value: string;
}

export interface CaseStudyHero {
  eyebrow: string;
  title: string;
  lede: string;
  meta: readonly CaseStudyMeta[];
  metrics: readonly Metric[];
  links: readonly CaseLink[];
  image: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
  };
}

export interface NextCase {
  label: string;
  title: string;
  meta: string;
  href: string;
}

interface CaseStudyLayoutProps {
  /** `banner` puts a wide visual under the headline; `split` places it beside the copy. */
  layout: 'banner' | 'split';
  hero: CaseStudyHero;
  next: NextCase;
  children: ReactNode;
}

function MetaList({ meta }: { meta: readonly CaseStudyMeta[] }) {
  return (
    <dl className={styles.metaList}>
      {meta.map((item) => (
        <div key={item.label} className={styles.metaItem}>
          <dt className={styles.metaLabel}>{item.label}</dt>
          <dd className={styles.metaValue}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Actions({ links }: { links: readonly CaseLink[] }) {
  if (links.length === 0) return null;
  return (
    <div className={styles.actions}>
      {links.map((link, index) => (
        <ButtonLink
          key={link.href}
          to={link.href}
          variant={index === 0 ? 'primary' : 'secondary'}
          size="md"
          iconEnd={link.external ? 'external' : 'arrow-right'}
        >
          {link.label}
        </ButtonLink>
      ))}
    </div>
  );
}

function Caption({ text, width, height }: { text: string; width: number; height: number }) {
  return (
    <figcaption className={styles.caption}>
      <span>{text}</span>
      <span className="num">
        {width} × {height}
      </span>
    </figcaption>
  );
}

/**
 * Shared editorial frame for case studies: back link, headline block, visual, metrics band
 * and a "next case study" bridge.
 */
export function CaseStudyLayout({ layout, hero, next, children }: CaseStudyLayoutProps) {
  const isBanner = layout === 'banner';

  return (
    <article className={styles.article}>
      <header className={cx('container', styles.hero)}>
        <div className={styles.backRow}>
          <AppLink to="/#work" className={styles.backLink}>
            <Icon name="chevron-left" size={15} />
            Selected work
          </AppLink>
        </div>

        <div className={cx(styles.heroGrid, !isBanner && styles.heroGridSplit, !isBanner && styles.split)}>
          <div className={styles.heroCopy}>
            <p className={cx('eyebrow', styles.eyebrow)}>{hero.eyebrow}</p>
            <h1 className={cx('display-xl', styles.title)}>{hero.title}</h1>
            <p className={styles.lede}>{hero.lede}</p>
            {!isBanner && (
              <>
                <div className={styles.metaBox}>
                  <MetaList meta={hero.meta} />
                </div>
                <Actions links={hero.links} />
              </>
            )}
            {isBanner && <Actions links={hero.links} />}
          </div>

          {isBanner ? (
            <div className={styles.metaBox}>
              <MetaList meta={hero.meta} />
            </div>
          ) : (
            <figure className={styles.figure}>
              <div className={styles.media}>
                <img
                  src={hero.image.src}
                  srcSet={hero.image.srcSet}
                  sizes="(max-width: 960px) 92vw, 46vw"
                  width={hero.image.width}
                  height={hero.image.height}
                  alt={hero.image.alt}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <figcaption className={styles.caption}>
                <span>{hero.image.caption}</span>
              </figcaption>
            </figure>
          )}
        </div>

        {isBanner && (
          <figure className={cx(styles.figure, styles.banner)}>
            <div className={cx(styles.media, styles.bannerMedia)}>
              <img
                src={hero.image.src}
                srcSet={hero.image.srcSet}
                sizes="(max-width: 1360px) 92vw, 1216px"
                width={hero.image.width}
                height={hero.image.height}
                alt={hero.image.alt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <Caption text={hero.image.caption} width={hero.image.width} height={hero.image.height} />
          </figure>
        )}

        {hero.metrics.length > 0 && (
          <ul className={styles.metrics} aria-label="Key outcomes">
            {hero.metrics.map((metric) => (
              <li key={metric.label} className={styles.metric}>
                <span className={cx(styles.metricValue, 'num')}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </li>
            ))}
          </ul>
        )}
      </header>

      {children}

      <div className="container">
        <aside className={styles.next} aria-label="Next case study">
          <Reveal>
            <AppLink to={next.href} className={styles.nextLink}>
              <span className={styles.nextEyebrow}>{next.label}</span>
              <span className={styles.nextTitle}>{next.title}</span>
              <span className={styles.nextMeta}>{next.meta}</span>
              <span className={styles.nextArrow} aria-hidden="true">
                <Icon name="arrow-right" size={22} />
              </span>
            </AppLink>
          </Reveal>
        </aside>
      </div>
    </article>
  );
}
