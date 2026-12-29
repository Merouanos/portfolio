import type { ArchitectureNode, CaseLink, ProductDecision, ProductScreen } from '../types';

export const wenariHero = {
  eyebrow: 'Case study · Flagship product',
  title: 'Wenari',
  lede: 'Your money, made clear. An AI-powered personal finance app built solo — from an empty repository to a live web app and a public Google Play release.',
  meta: [
    { label: 'Role', value: 'Founder & Solo Full-Stack Engineer' },
    { label: 'Timeline', value: 'September 2026 — Present' },
    { label: 'Scope', value: 'Product · UX · Mobile · API · Data · Infrastructure' },
    { label: 'Status', value: 'Live on the web & Google Play · iOS in preparation' },
  ],
  metrics: [
    { value: '140+', label: 'currencies in one multi-account ledger' },
    { value: '7', label: 'languages, localised end to end' },
    { value: '12', label: 'testers in a 14-day closed test' },
    { value: '0 → 1', label: 'empty repository to public release' },
  ],
  links: [
    {
      label: 'Open the web app',
      href: 'https://wenari-mobile.vercel.app/',
      external: true,
    },
    {
      label: 'View on Google Play',
      href: 'https://play.google.com/store/apps/details?id=com.wenari.app',
      external: true,
    },
  ] satisfies CaseLink[],
  image: {
    src: '/images/wenari-wide-1280.webp',
    srcSet:
      '/images/wenari-wide-800.webp 800w, /images/wenari-wide-1024.webp 1024w, /images/wenari-wide-1280.webp 1280w',
    width: 1280,
    height: 720,
    alt: 'Two smartphone screens showing Wenari: the home screen with total balance and safe-to-spend, and the spending-by-category view.',
    caption: 'Home and spending views from the public store artwork.',
  },
};

export const wenariProblem = {
  eyebrow: '01 · The problem',
  title: 'Money tracking usually asks people to become spreadsheets.',
  paragraphs: [
    'Most finance tools assume one bank, one currency and a patient user. Real life is messier: a main account, a wallet, savings, a debt owed in parts, a trip being saved for — often across borders and currencies. By the time an app asks for manual conversions and a dozen categories, tracking quietly stops.',
    'Wenari set out to answer the daily question in seconds: where is my money going, and can I spend this? The product had to feel calm enough to open every day and structured enough to be trusted with real balances.',
  ],
};

export const wenariPillars = [
  {
    id: 'ledger',
    index: 'A',
    title: 'A ledger that models real life',
    body: 'Income, expenses and transfers across multiple accounts in 140+ currencies, with partial debt repayments, savings goals, recurring expenses and forecasts. Balances, spending and “safe to spend” are views of the same consistent ledger.',
  },
  {
    id: 'ai-entry',
    index: 'B',
    title: 'AI that removes typing, not judgement',
    body: 'Describe a transaction in text or by voice, scan a receipt or import a bank statement. Extraction is the shortcut; a review step is the safety net. AI output only becomes a transaction once the user confirms it.',
  },
  {
    id: 'assistant',
    index: 'C',
    title: 'An assistant grounded in your data',
    body: 'A built-in financial assistant answers money questions using the user’s saved multi-account ledger — not generic advice. Asking “how much did I spend on dining this month?” works because the assistant reads the same data the screens do.',
  },
  {
    id: 'experience',
    index: 'D',
    title: 'Built for daily use, in seven languages',
    body: 'A home for total balance and safe-to-spend, spending by category with month-end pacing, limits, goals, achievements and exchange rates. Localised for English, Arabic, French, Spanish, Portuguese, German and Afrikaans.',
  },
];

export const wenariArchitecture = {
  eyebrow: '02 · Architecture',
  title: 'How the pieces fit together',
  intro:
    'A logical view derived from the documented production stack. Select a layer to see what it does and why it is there.',
  flowNote: 'AI drafts are validated and reviewed by the user before they write to the ledger.',
  nodes: [
    {
      id: 'client',
      index: '01',
      title: 'Mobile client',
      subtitle: 'React Native · Expo Router',
      stack: ['React Native', 'Expo Router', 'TypeScript', 'TanStack Query', 'Zustand', 'i18next'],
      rationale:
        'One TypeScript codebase for Android and iOS, plus the deployed web app at wenari-mobile.vercel.app. TanStack Query keeps server state and caching predictable, Zustand holds local UI state, and every string is localised for seven languages. Android and the web app are live; iOS is in preparation.',
    },
    {
      id: 'api',
      index: '02',
      title: 'API & AI orchestration',
      subtitle: 'Node.js · Express',
      stack: ['Node.js', 'Express', 'REST API', 'Validation', 'AI orchestration', 'Usage quotas'],
      rationale:
        'All AI workflows — text and voice entry, receipt scanning, bank-statement import and the assistant — run through the API. Outputs are validated before they can reach the ledger, and usage quotas keep per-request AI costs sustainable.',
    },
    {
      id: 'data',
      index: '03',
      title: 'Ledger & object storage',
      subtitle: 'PostgreSQL · Supabase · Cloudflare R2',
      stack: ['PostgreSQL (Supabase)', 'Multi-account ledger', '140+ currencies', 'Cloudflare R2'],
      rationale:
        'The ledger is relational by nature: transfers, partial debt repayments, savings goals, recurring expenses and forecasts must stay consistent across accounts and currencies. Receipt and statement files live in Cloudflare R2 object storage, separate from the ledger.',
    },
    {
      id: 'ops',
      index: '04',
      title: 'Operations & release',
      subtitle: 'Vercel · Web app · Telegram alerts · Google Play',
      stack: ['Vercel', 'Web app', 'Telegram operational alerts', '14-day closed test', 'Google Play'],
      rationale:
        'Wenari is deployed on Vercel with a live web app at wenari-mobile.vercel.app, and Telegram alerts surface operational issues without waiting for a dashboard visit. The Android release went through Google Play’s 14-day closed test with 12 testers, whose feedback was evaluated before the public launch.',
    },
  ] satisfies ArchitectureNode[],
};

export const wenariDecisions: ProductDecision[] = [
  {
    index: '01',
    title: 'AI output is a suggestion, not a fact.',
    problem:
      'Extraction is probabilistic. One misread receipt or misheard voice note can corrupt a balance — and a finance app that silently gets your money wrong loses trust immediately.',
    decision:
      'Every AI-extracted transaction is parsed into a draft, validated, and shown for review before it is saved. Nothing writes straight into the ledger, and the user can edit any field.',
    outcome: 'AI removes typing without removing judgement. The ledger reflects what the user confirmed.',
  },
  {
    index: '02',
    title: 'Quotas are a product decision.',
    problem:
      'AI calls carry a real cost per use. Unlimited extraction and chat would make a consumer app hard to keep sustainable.',
    decision:
      'Usage quotas are built into the API’s AI orchestration, so AI features stay available where they matter most while usage stays inside a deliberate cost envelope.',
    outcome: 'AI features remain part of the product rather than a feature that has to be switched off later.',
  },
  {
    index: '03',
    title: 'Model the ledger for real life.',
    problem:
      'Splitting rent, repaying a friend in parts, saving for a trip and holding balances in different currencies do not fit a single “expense” table.',
    decision:
      'A relational data model built around multiple accounts and 140+ currencies, with transfers, partial debt repayments, savings goals, recurring expenses and forecasts.',
    outcome: 'Several accounts and currencies can be understood together, in one place.',
  },
  {
    index: '04',
    title: 'Take it all the way to release.',
    problem:
      'An app in a repository is not a product. Launching means passing store requirements, surviving real devices and watching what happens after install.',
    decision:
      'Owned product, UX, architecture, release and operations: localisation for seven languages, a 14-day closed test with 12 testers, Telegram operational alerts, and an iOS build in preparation.',
    outcome: 'Wenari is live on the web and publicly available on Google Play for Android, with iOS in preparation.',
  },
];

export const wenariScreens: ProductScreen[] = [
  {
    id: 'home',
    src: '/images/wenari-screen-01.webp',
    width: 640,
    height: 1138,
    title: 'Home & safe to spend',
    caption: 'Total balance, safe-to-spend and recent activity in a single calm view.',
  },
  {
    id: 'log',
    src: '/images/wenari-screen-03.webp',
    width: 640,
    height: 1138,
    title: 'Log a spend in seconds',
    caption: 'Type, scan or tap — or describe the transaction and let AI draft it.',
  },
  {
    id: 'categories',
    src: '/images/wenari-screen-02.webp',
    width: 640,
    height: 1138,
    title: 'See where money goes',
    caption: 'Spending by category, compared with last month, with a month-end pace estimate.',
  },
  {
    id: 'limits',
    src: '/images/wenari-screen-04.webp',
    width: 640,
    height: 1138,
    title: 'Know before you overspend',
    caption: 'Spending limits for everything, a category or a single account.',
  },
  {
    id: 'goals',
    src: '/images/wenari-screen-05.webp',
    width: 640,
    height: 1138,
    title: 'Save for what matters',
    caption: 'Savings goals with targets, currencies and optional dates.',
  },
  {
    id: 'currencies',
    src: '/images/wenari-screen-08.webp',
    width: 640,
    height: 1138,
    title: '140+ currencies, seven languages',
    caption: 'Exchange rates and a fully localised interface for cross-border money.',
  },
];

export const wenariStack = [
  'React Native',
  'Expo Router',
  'TypeScript',
  'TanStack Query',
  'Zustand',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Supabase',
  'Cloudflare R2',
  'Vercel',
  'OpenAI API',
  'Gemini API',
  'Cloudflare Workers AI',
];

export const wenariLessons = [
  {
    title: 'Review beats pure automation',
    body: 'The most valuable AI feature in a finance app is the one that knows when to ask for confirmation. Designing the review step carefully mattered more than shaving a second off extraction.',
  },
  {
    title: 'Cost belongs in the product brief',
    body: 'Usage quotas are usually treated as an infrastructure detail. For an AI-heavy consumer product they shape the experience, so I designed them in from the start.',
  },
  {
    title: 'Launch is a sequence, not a moment',
    body: 'Closed testing, localisation, operational alerts and store feedback are all part of building the product. Shipping Wenari on the web and Google Play — and preparing iOS — has been the clearest lesson in ownership I have had.',
  },
];
