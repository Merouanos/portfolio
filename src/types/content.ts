/** Shared content types for the portfolio's data-driven sections. */

export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface CaseLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  org: string;
  orgNote: string;
  summary: string;
  highlights?: string[];
  tags?: string[];
  quote?: {
    text: string;
    author: string;
    role: string;
  };
  caseStudy?: {
    label: string;
    href: string;
  };
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  note?: string;
}

export interface Principle {
  id: string;
  title: string;
  example: string;
}

export interface CapabilityGroup {
  id: string;
  label: string;
  items: string[];
  highlight?: boolean;
}

export interface LanguageSkill {
  name: string;
  level: string;
  note?: string;
}

export interface BeyondCodeCard {
  id: string;
  kicker: string;
  title: string;
  body: string;
  tone: 'paper' | 'sage';
  meta?: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface Interest {
  id: string;
  label: string;
  note: string;
}

export interface Hotspot {
  id: string;
  index: string;
  label: string;
  note: string;
  x: number;
  y: number;
}

export interface DocumentPage {
  label: string;
  src: string;
  srcSmall: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProfessionalDocument {
  id: string;
  title: string;
  kicker: string;
  description: string;
  fileHref: string;
  downloadName: string;
  fileMeta: string;
  facts: Fact[];
  pages: DocumentPage[];
}

export interface Recommendation {
  quote: string;
  emphasis: string;
  author: string;
  role: string;
  org: string;
  date: string;
  sourceLabel: string;
}

export interface LinkedInRecommendation {
  id: string;
  name: string;
  role: string;
  org: string;
  relationship: string;
  date: string;
  source: string;
  excerpt: string;
  highlight: string;
  paragraphs: string[];
}

/* ── Homepage work entries ─────────────────────────────────────── */

export interface ProjectHighlight {
  id: string;
  name: string;
  role: string;
  category: string;
  timeline: string;
  summary: string;
  metrics: Metric[];
  points: string[];
  stackLabel: string;
  statusLabel: string;
  image: {
    src: string;
    srcSet: string;
    width: number;
    height: number;
    alt: string;
  };
  caseStudy: {
    label: string;
    href: string;
  };
  externalLinks: SocialLink[];
  disclosure?: {
    label: string;
    title: string;
    body: string;
    flow: string[];
  };
}

/* ── Open source ───────────────────────────────────────────────── */

export type PullRequestStatus = 'open' | 'merged' | 'closed';

export interface PullRequest {
  number: number;
  title: string;
  status: PullRequestStatus;
  opened: string;
  url: string;
  issue?: {
    number: number;
    url: string;
  };
  summary: string;
  change: string;
  stats: string;
  focus: string[];
}

/* ── Case studies ──────────────────────────────────────────────── */

export interface ArchitectureNode {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  stack: string[];
  rationale: string;
}

export interface ProductDecision {
  index: string;
  title: string;
  problem: string;
  decision: string;
  outcome: string;
}

export interface ProductScreen {
  id: string;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
}

export interface FlowStep {
  index: string;
  label: string;
  detail: string;
}

export interface Co2Effect {
  id: string;
  title: string;
  detail: string;
}
