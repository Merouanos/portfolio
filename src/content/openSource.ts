import type { PullRequest } from '../types';

export const yakRepo = {
  name: 'Yak',
  url: 'https://github.com/galaxuslabs/yak',
  site: 'https://yak.style/',
  description:
    'A zero-runtime CSS-in-JS compiler for React and Solid with a styled-components API, written in Rust and powered by SWC.',
};

export const prStatusVerifiedOn = '29 December 2026';

export const yakMetrics = [
  { value: '2', label: 'open pull requests' },
  { value: '4', label: 'fixture output modes in PR #871' },
  { value: '47', label: 'parser tests added in PR #872' },
  { value: '16', label: 'selector fixtures added in PR #872' },
];

export const yakPullRequests: PullRequest[] = [
  {
    number: 871,
    title: 'Preserve default className for falsy css conditions',
    status: 'open',
    opened: '28 Dec 2026',
    url: 'https://github.com/galaxuslabs/yak/pull/871',
    issue: {
      number: 834,
      url: 'https://github.com/galaxuslabs/yak/issues/834',
    },
    summary:
      'A falsy css condition was compiled into className="", silently overriding a component’s default className parameter. The compiler now emits undefined, so JavaScript’s own default-parameter behaviour takes over.',
    change:
      'In fold_css_expr(), a false && CSS expression now produces undefined instead of an empty string.',
    stats: '13 files · +307 −185',
    focus: ['SWC fold pass', 'Rust', 'Fixture tests in 4 output modes', 'Changeset'],
  },
  {
    number: 872,
    title: 'Detect dynamic CSS selectors',
    status: 'open',
    opened: '29 Dec 2026',
    url: 'https://github.com/galaxuslabs/yak/pull/872',
    issue: {
      number: 849,
      url: 'https://github.com/galaxuslabs/yak/issues/849',
    },
    summary:
      'Interpolating a runtime value into a selector was silently converted into a CSS variable — producing selectors like &:var(--…) that browsers discard. The build now fails with a clear diagnostic instead.',
    change:
      'Statement-boundary tracking in the CSS parser lets the SWC transform distinguish selector context from property context, including when a statement spans incremental parser calls.',
    stats: '49 files · +561 −1',
    focus: ['CSS-in-JS parser', 'SWC visitor', 'Compiler diagnostics', '47 parser tests · 16 selector fixtures'],
  },
];

export const yakCodeExamples = {
  defaultClassName: {
    title: 'Default className lost on a falsy condition',
    before: `<Button css={false && css\`color: red;\`} />\n// compiled className="" → overrides the default`,
    after: `<Button css={false && css\`color: red;\`} />\n// compiled className={undefined} → default kept`,
    note: 'A component declared as function Button({ className = "default-button" }) keeps its default class.',
  },
  dynamicSelector: {
    title: 'A runtime value inside a selector',
    source: `const Box = styled.div<{ $state: string }>\`
  &:\${({ $state }) => $state} {
    color: red;
  }
\`;`,
    diagnostic:
      'Dynamic values are not supported in selectors, because the selector must be known at build time.',
    note: 'Previously this compiled to &:var(--…) with no error; browsers dropped the rule silently.',
  },
};

export const yakApproach = [
  {
    index: '01',
    title: 'Reproduce the edge case',
    detail:
      'Start from a minimal snippet that compiles without an error but produces output that breaks at runtime or gets discarded by the browser.',
  },
  {
    index: '02',
    title: 'Trace the transform',
    detail:
      'Follow the expression through yak_swc’s fold pass and the css_in_js_parser to find where generated output stops matching JavaScript or CSS semantics.',
  },
  {
    index: '03',
    title: 'Fix at the source',
    detail:
      'Change the lowering itself — emit undefined instead of an empty string, or track statement boundaries so the parser knows when it is inside a selector.',
  },
  {
    index: '04',
    title: 'Lock it down',
    detail:
      'Add fixture tests for dev, prod and turbo outputs, parser unit tests where parsing changed, and a changeset for the release notes.',
  },
];

export const yakTakeaways = [
  {
    title: 'Transformations must preserve semantics',
    body: 'A compiler can be syntactically correct and still wrong. Emitting an empty string instead of undefined looks harmless until it collides with a JavaScript default parameter.',
  },
  {
    title: 'Good errors are part of the product',
    body: 'Yak already rejected runtime values inside at-rule queries. Extending the same clear message to selectors turns a silent, broken build into a fixable moment.',
  },
  {
    title: 'Reading Rust is a transferable skill',
    body: 'I started with C because I wanted to know what happens beneath the abstractions. Working in Yak’s Rust and SWC codebase is that same curiosity, applied to real compiler behaviour.',
  },
];
