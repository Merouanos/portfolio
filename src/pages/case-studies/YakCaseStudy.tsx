/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- Keyboard access to the horizontally scrollable code samples. */
import { AppLink } from '../../components/ui/Link';
import {
  prStatusVerifiedOn,
  yakApproach,
  yakCodeExamples,
  yakPullRequests,
  yakTakeaways,
} from '../../content/openSource';
import { getPortfolioProject } from '../../content/portfolio';
import { CaseStudyShell } from '../work/CaseStudyShell';
import { DetailList, DetailSection, InfoGrid } from './CaseStudyParts';
import styles from './CaseStudyDetails.module.css';

const project = getPortfolioProject('yak');
const getPullRequest = (number: number) => {
  const pullRequest = yakPullRequests.find((item) => item.number === number);
  if (!pullRequest) throw new Error(`Yak pull request #${number} is missing.`);
  return pullRequest;
};
const defaultClassPr = getPullRequest(871);
const dynamicSelectorPr = getPullRequest(872);
const yakMetrics = [
  { value: '2', label: 'open pull requests' },
  { value: '4', label: 'fixture output modes in PR #871' },
  { value: '47', label: 'parser tests added in PR #872' },
  { value: '16', label: 'selector fixtures added in PR #872' },
];

export function YakCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/open-source/yak"
      seoTitle="Yak pull requests — Rust and SWC"
      seoDescription="Two open Yak pull requests for default className handling and dynamic CSS selector diagnostics."
      projectRole="Open-source contributor"
      timeline="PRs opened 28–29 December 2026"
      eyebrow="Open source · Rust + SWC"
      metrics={yakMetrics}
    >
      <DetailSection
        eyebrow="01 · PR #871"
        title={
          <>
            Preserve default className for falsy CSS conditions
            <span className={styles.status}>Open</span>
          </>
        }
      >
        <p>
          A falsy CSS condition used to compile to an empty class name, overriding a component’s
          default. The change returns <code>undefined</code> so JavaScript keeps the default
          parameter. The regression fixture covers development, production and turbo output modes.
        </p>
        <pre
          className={styles.code}
          tabIndex={0}
          aria-label="Before and after output from Yak pull request 871"
        >
          <code>
            {yakCodeExamples.defaultClassName.before}
            {'\n\n'}
            {yakCodeExamples.defaultClassName.after}
          </code>
        </pre>
        <p>
          <AppLink to={defaultClassPr.issue?.url ?? 'https://github.com/galaxuslabs/yak/issues/834'}>
            Issue #834
            <span aria-hidden="true"> ↗</span>
          </AppLink>
        </p>
      </DetailSection>

      <DetailSection
        eyebrow="02 · PR #872"
        title={
          <>
            Detect dynamic CSS selectors
            <span className={styles.status}>Open</span>
          </>
        }
      >
        <p>
          A runtime value inside a selector could become invalid CSS and fail silently. This change
          tracks statement boundaries so the compiler can return a clear error when a selector is
          not known at build time.
        </p>
        <pre
          className={styles.code}
          tabIndex={0}
          aria-label="Example dynamic selector syntax from Yak pull request 872"
        >
          <code>{yakCodeExamples.dynamicSelector.source}</code>
        </pre>
        <p>{yakCodeExamples.dynamicSelector.diagnostic}</p>
        <p>
          <AppLink to={dynamicSelectorPr.issue?.url ?? 'https://github.com/galaxuslabs/yak/issues/849'}>
            Issue #849
            <span aria-hidden="true"> ↗</span>
          </AppLink>
        </p>
      </DetailSection>

      <DetailSection eyebrow="03 · Approach" title="How I approached both fixes" layout="stacked">
        <InfoGrid
          columns={2}
          items={yakApproach.map((step) => ({
            id: step.index,
            title: step.title,
            detail: step.detail,
            meta: step.index,
          }))}
        />
      </DetailSection>

      <DetailSection eyebrow="04 · Tests & status" title="Tests and current status">
        <p>
          PR #871 adds compiler fixtures for four output modes. PR #872 adds 47 parser tests and 16
          selector fixtures. GitHub showed both pull requests open when I checked on{' '}
          {prStatusVerifiedOn}.
        </p>
      </DetailSection>

      <DetailSection eyebrow="05 · Takeaways" title="What I took away">
        <DetailList>
          {yakTakeaways.map((takeaway) => (
            <li key={takeaway.title}>
              <strong>{takeaway.title}.</strong> {takeaway.body}
            </li>
          ))}
        </DetailList>
      </DetailSection>
    </CaseStudyShell>
  );
}
