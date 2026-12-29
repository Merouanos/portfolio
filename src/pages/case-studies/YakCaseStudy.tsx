/* eslint-disable jsx-a11y/no-noninteractive-tabindex -- Keyboard access to the horizontally scrollable code sample. */
import { AppLink } from '../../components/ui/Link';
import { getPortfolioProject } from '../../content/portfolio';
import {
  prStatusVerifiedOn,
  yakCodeExamples,
  yakPullRequests,
} from '../../content/openSource';
import { CaseStudyShell } from '../work/CaseStudyShell';
import styles from './CaseStudyDetails.module.css';

const project = getPortfolioProject('yak');
const getPullRequest = (number: number) => {
  const pullRequest = yakPullRequests.find((item) => item.number === number);
  if (!pullRequest) throw new Error(`Yak pull request #${number} is missing.`);
  return pullRequest;
};
const defaultClassPr = getPullRequest(871);
const dynamicSelectorPr = getPullRequest(872);

export function YakCaseStudy() {
  return (
    <CaseStudyShell
      project={project}
      path="/open-source/yak"
      seoTitle="Yak pull requests — Rust and SWC"
      seoDescription="Two open Yak pull requests for default className handling and dynamic CSS selector diagnostics."
      projectRole="Open-source contributor"
      timeline="PRs opened 28–29 December 2026"
    >
      <section className={styles.detailSection}>
        <h2>
          PR #871 · Preserve default className for falsy CSS conditions
          <span className={styles.status}>Open</span>
        </h2>
        <p>
          A falsy CSS condition used to compile to an empty class name, overriding a component’s
          default. The change returns <code>undefined</code> so JavaScript keeps the default
          parameter. The regression fixture covers development, production and turbo output modes.
        </p>
        <p>
          <AppLink to={defaultClassPr.url}>Open PR #871 ↗</AppLink>
          {' · '}
          <AppLink to={defaultClassPr.issue?.url ?? 'https://github.com/galaxuslabs/yak/issues/834'}>
            Issue #834 ↗
          </AppLink>
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>
          PR #872 · Detect dynamic CSS selectors
          <span className={styles.status}>Open</span>
        </h2>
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
        <p>
          <AppLink to={dynamicSelectorPr.url}>Open PR #872 ↗</AppLink>
          {' · '}
          <AppLink to={dynamicSelectorPr.issue?.url ?? 'https://github.com/galaxuslabs/yak/issues/849'}>
            Issue #849 ↗
          </AppLink>
        </p>
      </section>

      <section className={styles.detailSection}>
        <h2>Tests and status</h2>
        <p>
          PR #871 adds compiler fixtures for four output modes. PR #872 adds 47 parser tests and 16
          selector fixtures. GitHub showed both pull requests open when I checked on {prStatusVerifiedOn}.
        </p>
        <p>
          <AppLink to="https://github.com/galaxuslabs/yak">Yak repository ↗</AppLink>
        </p>
      </section>
    </CaseStudyShell>
  );
}
