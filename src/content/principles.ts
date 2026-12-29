import type { Principle } from '../types';

export const principles: Principle[] = [
  {
    id: 'understand',
    title: 'Understand the problem before choosing the technology.',
    example:
      'Before modelling Wenari, I mapped how one purchase can touch two accounts, a partial debt repayment, a savings goal and a currency conversion. The schema followed the behaviour, not the other way round.',
  },
  {
    id: 'question',
    title: 'Question assumptions, including my own.',
    example:
      'I first treated AI extraction as a shortcut straight into the ledger. A wrong balance costs more trust than manual entry — so AI output became a suggestion that is validated and editable before it is saved.',
  },
  {
    id: 'reliability',
    title: 'Build for reliability, not just the happy path.',
    example:
      'At IndieKidz, deleting a book’s files became a background job that archives, verifies and retries before removing anything. On Wenari, usage quotas keep AI features sustainable in production.',
  },
  {
    id: 'beyond-ticket',
    title: 'Think about the product beyond the ticket.',
    example:
      'Asset export ZIPs weighed about 860 MB. Compressing images cut them to about 150 MB — the ticket was image compression, the outcome was a download that is roughly 83% smaller.',
  },
  {
    id: 'ownership',
    title: 'Take responsibility for what happens after deployment.',
    example:
      'I set up Grafana from scratch at IndieKidz, wired Telegram operational alerts into Wenari, and ran its Google Play closed test with 12 testers over 14 days before the public launch.',
  },
  {
    id: 'simplicity',
    title: 'Prefer meaningful improvements over unnecessary complexity.',
    example:
      'In Yak, I fixed dynamic selector handling inside the existing parser and SWC visitor, with fixture tests, instead of bolting on a second validation layer.',
  },
];
