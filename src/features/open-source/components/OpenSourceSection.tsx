import { m } from 'motion/react';
import { Badge } from '../../../components/ui/Badge';
import { ButtonLink } from '../../../components/ui/Button';
import { Icon } from '../../../components/ui/Icon';
import { AppLink } from '../../../components/ui/Link';
import { Reveal } from '../../../components/ui/Reveal';
import { TagList } from '../../../components/ui/Tag';
import { prStatusVerifiedOn, yakPullRequests, yakRepo } from '../../../content/openSource';
import { VIEWPORT, fadeUpItem, revealVariants, staggerContainer } from '../../../lib/motion/variants';
import { cx } from '../../../lib/utils/cx';
import styles from './OpenSourceSection.module.css';

const statusLabel = {
  open: 'Open PR',
  merged: 'Merged',
  closed: 'Closed',
} as const;

const yakStack = ['Rust', 'SWC', 'TypeScript', 'React', 'Solid', 'CSS-in-JS'];

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className={cx('section', styles.section)}
      aria-labelledby="open-source-title"
    >
      <div className="container">
        <div className={styles.grid}>
          <m.div
            className={styles.intro}
            variants={revealVariants(0, 22)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            <p className="eyebrow">02 · Open source</p>
            <h2 id="open-source-title" className="display">
              Close to the <span className={styles.repoName}>compiler</span>.
            </h2>
            <div className={styles.introBody}>
              <p className="body">
                <strong className="text-ink">Yak</strong> is a zero-runtime CSS-in-JS compiler for
                React and Solid with a styled-components API, written in Rust and powered by SWC.
                I went into an unfamiliar compiler codebase to fix edge cases where valid-looking
                input produced broken output.
              </p>
              <p className="body-sm">
                Both contributions change the compiler itself: one preserves JavaScript semantics
                for default class names, the other turns a silent, broken build into a clear
                compile-time error — each covered by fixtures and tests.
              </p>
            </div>
            <TagList items={yakStack} className={styles.tags} label="Yak technologies" />
            <div className={styles.actions}>
              <ButtonLink to="/open-source/yak" variant="primary" iconEnd="arrow-right">
                Read the Yak contribution notes
              </ButtonLink>
              <AppLink to={yakRepo.url} className={styles.repoLink}>
                {yakRepo.url.replace('https://github.com/', '')}
                <Icon name="external" size={14} />
              </AppLink>
            </div>
          </m.div>

          <m.div
            className={styles.prs}
            variants={staggerContainer(0.09, 0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {yakPullRequests.map((pr) => (
              <m.article key={pr.number} className={styles.prCard} variants={fadeUpItem}>
                <header className={styles.prHead}>
                  <span className={cx(styles.prNumber, 'num')}>PR #{pr.number}</span>
                  <Badge tone={pr.status === 'open' ? 'sage' : 'neutral'} dot pulse={pr.status === 'open'}>
                    {statusLabel[pr.status]}
                  </Badge>
                  <span className={cx(styles.prDate, 'num')}>Opened {pr.opened}</span>
                </header>
                <h3 className={styles.prTitle}>{pr.title}</h3>
                <p className={styles.prSummary}>{pr.summary}</p>
                <footer className={styles.prFoot}>
                  <span className={cx(styles.prStats, 'num')}>{pr.stats}</span>
                  {pr.issue && (
                    <span className={cx(styles.prIssue, 'num')}>Fixes issue #{pr.issue.number}</span>
                  )}
                  <AppLink to={pr.url} className={styles.prLink}>
                    View pull request
                    <Icon name="external" size={14} />
                  </AppLink>
                </footer>
              </m.article>
            ))}

            <Reveal>
              <p className={styles.statusNote}>
                <Icon name="clock" size={15} className={styles.statusIcon} />
                <span>
                  Status verified on {prStatusVerifiedOn}: both pull requests were open and under
                  review at the time of writing.
                </span>
              </p>
            </Reveal>
          </m.div>
        </div>
      </div>
    </section>
  );
}
