/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- The code specimens scroll horizontally and must be reachable by keyboard (WCAG 2.1.1). */
import { CaseSection } from '../../components/layout/CaseSection';
import { Badge } from '../../components/ui/Badge';
import { ButtonLink } from '../../components/ui/Button';
import { Icon } from '../../components/ui/Icon';
import { AppLink } from '../../components/ui/Link';
import { Reveal } from '../../components/ui/Reveal';
import { TagList } from '../../components/ui/Tag';
import {
  prStatusVerifiedOn,
  yakApproach,
  yakCodeExamples,
  yakPullRequests,
  yakRepo,
  yakTakeaways,
} from '../../content/openSource';
import { ContactSection } from '../../features/contact';
import { Seo } from '../../lib/seo/Seo';
import { cx } from '../../lib/utils/cx';
import styles from './YakPage.module.css';

const seoDescription =
  'Inside Yak, a zero-runtime CSS-in-JS compiler: two open pull requests fixing default class names and dynamic CSS selectors, with parser tests and SWC fixtures.';

const seoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Yak contributions — compiler internals in Rust and SWC',
  description: seoDescription,
  about: {
    '@type': 'SoftwareSourceCode',
    name: 'Yak',
    codeRepository: 'https://github.com/galaxuslabs/yak',
    programmingLanguage: ['Rust', 'TypeScript'],
  },
  author: {
    '@type': 'Person',
    name: 'Merouane Belmokhtar',
    url: 'https://merouanos.com/',
  },
  mainEntityOfPage: 'https://merouanos.com/open-source/yak',
  datePublished: '2026-12-29',
};

const statusLabel = {
  open: 'Open PR',
  merged: 'Merged',
  closed: 'Closed',
} as const;

const yakStack = ['Rust', 'SWC', 'TypeScript', 'React', 'Solid', 'CSS-in-JS'];

const repoFacts = [
  { label: 'Repository', value: 'galaxuslabs/yak' },
  { label: 'What it is', value: 'Zero-runtime CSS-in-JS compiler for React & Solid, styled-components API' },
  { label: 'Powered by', value: 'Rust · SWC' },
  { label: 'My focus', value: 'SWC fold pass · CSS parser · fixture tests' },
  { label: 'Status', value: `2 open pull requests · verified ${prStatusVerifiedOn}` },
];

const metrics = [
  { value: '#871', label: '13 files changed · +307 −185' },
  { value: '#872', label: '49 files changed · +561 −1' },
  { value: '47', label: 'CSS parser unit tests passing' },
  { value: '16', label: 'dynamic-selector fixture tests passing' },
];

export default function YakPage() {
  return (
    <>
      <Seo
        title="Yak contributions — Rust & SWC compiler notes"
        description={seoDescription}
        path="/open-source/yak"
        type="article"
        jsonLd={seoJsonLd}
      />

      <article>
        <header className={cx('container', styles.hero)}>
          <div className={styles.backRow}>
            <AppLink to="/#open-source" className={styles.backLink}>
              <Icon name="chevron-left" size={15} />
              Open source
            </AppLink>
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className="eyebrow">Open source · Compiler internals</p>
              <h1 className={cx('display-xl', styles.title)}>Yak</h1>
              <p className={styles.lede}>
                Finding edge cases in a zero-runtime CSS-in-JS compiler — inside Rust, SWC and an
                unfamiliar parser, where a valid-looking build can still produce broken CSS.
              </p>
              <TagList items={yakStack} className={styles.tags} label="Technologies explored" />
              <div className={styles.actions}>
                <ButtonLink to={yakRepo.url} variant="primary" iconEnd="external">
                  View the Yak repository
                </ButtonLink>
                <ButtonLink to={yakRepo.site} variant="secondary" iconEnd="external">
                  yak.style
                </ButtonLink>
              </div>
            </div>

            <aside className={styles.repoCard} aria-label="Repository at a glance">
              <p className={styles.repoKicker}>
                <span>Repository at a glance</span>
                <span className={styles.repoSlug}>galaxuslabs/yak</span>
              </p>
              <dl className={styles.facts}>
                {repoFacts.map((fact) => (
                  <div key={fact.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{fact.label}</dt>
                    <dd className={styles.factValue}>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          <ul className={styles.metrics} aria-label="Contribution numbers">
            {metrics.map((metric) => (
              <li key={metric.label} className={styles.metric}>
                <span className={cx(styles.metricValue, 'num')}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </li>
            ))}
          </ul>
        </header>

        <CaseSection
          eyebrow="01 · The contributions"
          title="Two fixes to compiler behaviour."
          intro={`Both pull requests were open and under review on ${prStatusVerifiedOn}. Each starts from a minimal reproducer and ends with fixture coverage across output modes.`}
        >
          <ol className={styles.contributions}>
            {yakPullRequests.map((pr) => (
              <li key={pr.number} className={styles.contribution}>
                <div className={styles.cHead}>
                  <span className={cx(styles.cNumber, 'num')}>PR #{pr.number}</span>
                  <Badge tone={pr.status === 'open' ? 'sage' : 'neutral'} dot pulse={pr.status === 'open'}>
                    {statusLabel[pr.status]}
                  </Badge>
                  <span className={cx(styles.cDate, 'num')}>Opened {pr.opened}</span>
                </div>

                <h3 className={styles.cTitle}>{pr.title}</h3>
                <p className={styles.cSummary}>{pr.summary}</p>
                <p className={styles.cChange}>
                  <span className={styles.cChangeLabel}>What changed</span>
                  {pr.change}
                </p>

                {pr.number === 871 && (
                  <div className={styles.codeGrid}>
                    <div className={styles.codeSingle}>
                      <span className={styles.codeLabel}>Before</span>
                      <pre
                        className={styles.code}
                        tabIndex={0}
                        aria-label="Before: compiled className is an empty string"
                      >
                        <code>{yakCodeExamples.defaultClassName.before}</code>
                      </pre>
                    </div>
                    <div className={styles.codeSingle}>
                      <span className={styles.codeLabel}>After</span>
                      <pre
                        className={styles.code}
                        tabIndex={0}
                        aria-label="After: compiled className is undefined"
                      >
                        <code>{yakCodeExamples.defaultClassName.after}</code>
                      </pre>
                    </div>
                    <p className={cx(styles.codeNote, styles.codeSingle)}>
                      {yakCodeExamples.defaultClassName.note}
                    </p>
                  </div>
                )}

                {pr.number === 872 && (
                  <>
                    <div className={styles.codeSingle}>
                      <span className={styles.codeLabel}>Reproducer</span>
                      <pre
                        className={styles.code}
                        tabIndex={0}
                        aria-label="Reproducer: styled component with a runtime value in a selector"
                      >
                        <code>{yakCodeExamples.dynamicSelector.source}</code>
                      </pre>
                    </div>
                    <p className={styles.diagnostic}>
                      <span className={styles.diagLabel}>Compiler diagnostic:</span>
                      <span>“{yakCodeExamples.dynamicSelector.diagnostic}”</span>
                    </p>
                    <p className={styles.codeNote}>{yakCodeExamples.dynamicSelector.note}</p>
                  </>
                )}

                <div className={styles.cFoot}>
                  <span className={cx(styles.cStats, 'num')}>{pr.stats}</span>
                  {pr.issue && (
                    <AppLink to={pr.issue.url} className={cx(styles.cIssue, 'num')}>
                      Fixes issue #{pr.issue.number}
                    </AppLink>
                  )}
                  <ButtonLink
                    to={pr.url}
                    variant="link"
                    iconEnd="external"
                    className={styles.cLink}
                  >
                    View pull request #{pr.number}
                  </ButtonLink>
                </div>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection
          tone="recessed"
          eyebrow="02 · How I approached it"
          title="Reproduce, trace, fix at the source, lock it down."
        >
          <ol className={styles.approach}>
            {yakApproach.map((step) => (
              <li key={step.index} className={styles.approachItem}>
                <span className={cx(styles.approachIndex, 'num')}>{step.index}</span>
                <h3 className={styles.approachTitle}>{step.title}</h3>
                <p className={styles.approachDetail}>{step.detail}</p>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection
          eyebrow="03 · What I took away"
          title="Compiler work changes how you read code."
        >
          <ul className={styles.takeaways}>
            {yakTakeaways.map((item) => (
              <li key={item.title} className={styles.takeaway}>
                <h3 className={styles.takeawayTitle}>{item.title}</h3>
                <p className={styles.takeawayBody}>{item.body}</p>
              </li>
            ))}
          </ul>
          <p className={styles.closing}>
            Before Yak, most of my day-to-day code was TypeScript, SQL, Python and a little C.
            Working inside a production Rust and SWC codebase was the point: an unfamiliar domain
            with real users, strong conventions, and edge cases that only show up when a
            transformation quietly changes what a program means.
          </p>
        </CaseSection>

        <div className="container">
          <aside className={styles.next} aria-label="Next case study">
            <Reveal>
              <AppLink to="/work/wenari" className={styles.nextLink}>
                <span className={styles.nextEyebrow}>Back to the flagship</span>
                <span className={styles.nextTitle}>Wenari</span>
                <span className={styles.nextMeta}>
                  From an empty repository to a public Google Play release
                </span>
                <span className={styles.nextArrow} aria-hidden="true">
                  <Icon name="arrow-right" size={22} />
                </span>
              </AppLink>
            </Reveal>
          </aside>
        </div>
      </article>

      <ContactSection />
    </>
  );
}
