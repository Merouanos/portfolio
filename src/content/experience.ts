import type { EducationEntry, ExperienceEntry } from '../types';

export const experienceIntro =
  'Product roles, production engineering and independent shipping — in reverse chronological order.';

export const experience: ExperienceEntry[] = [
  {
    id: 'project-2042-systems',
    period: 'Nov 2026 — Present',
    role: 'Software and Systems Engineer',
    org: 'Project 2042',
    orgNote: 'Germany · Remote',
    summary:
      'Write ClimateCraft’s requirements and specifications, improve its architecture and develop automated tests. Automated CI/CD releases to CurseForge for both the Bedrock and Java editions.',
    tags: ['Specifications', 'Architecture', 'Automated tests', 'CI/CD'],
    caseStudy: { label: 'ClimateCraft case study', href: '/work/climatecraft' },
  },
  {
    id: 'wenari-founder',
    period: 'Sep 2026 — Present',
    role: 'Founder & Solo Full-Stack Engineer',
    org: 'Wenari',
    orgNote: 'Independent product',
    summary:
      'Owned product, UX and architecture from first idea to a live web app and public Google Play release: mobile app, API, data model, infrastructure and Telegram operational alerts. Live on the web and Android; iOS is in preparation.',
    tags: ['React Native', 'Expo Router', 'Node.js', 'PostgreSQL', 'AI workflows'],
    caseStudy: { label: 'Wenari case study', href: '/work/wenari' },
  },
  {
    id: 'indiekidz',
    period: 'Sep 2026 — Dec 2026',
    role: 'Full-Stack Developer Intern',
    org: 'IndieKidz GmbH',
    orgNote: 'Berlin · Remote · Part-time',
    summary:
      'Shipped frontend, backend and API features for Occibo, an AI-powered SaaS for children’s book creation, collaborating with developers, UI/UX and QA. Cut asset ZIPs by about 83%, established Grafana from scratch, made file deletion verifiable, and worked across Google OAuth, production environments and CI/CD.',
    tags: ['Occibo SaaS', 'Grafana', 'Google OAuth', 'CI/CD', 'Cloudflare'],
    caseStudy: { label: 'Occibo case study', href: '/work/occibo' },
  },
  {
    id: 'project-2042-intern',
    period: 'Mar 2026 — Aug 2026',
    role: 'Product Engineer Intern',
    org: 'Project 2042',
    orgNote: 'Germany · Remote',
    summary:
      'As sole developer of ClimateCraft, delivered the first playable version of the climate game mod within two weeks of joining, then refined the specification and shipped the release version. It went on to attract 400+ organic downloads without paid marketing.',
    quote: {
      text: 'I would confidently recommend Merouane to any organization looking for a talented and dedicated game developer, software developer, or technical project contributor. He combines creativity with execution and consistently delivers results.',
      author: 'Dr.-Ing. Thomas M. Buro',
      role: 'Founder, ReduceCO2Now · LinkedIn recommendation, Aug 2026',
    },
    tags: ['ClimateCraft', 'Game systems', 'Rapid prototyping'],
    caseStudy: { label: 'ClimateCraft case study', href: '/work/climatecraft' },
  },
  {
    id: 'freelance',
    period: '2026',
    role: 'Freelance Web Developer',
    org: 'Upwork',
    orgNote: 'Remote · Independent',
    summary:
      'Delivered a US client’s marketing website from scratch in under 48 hours, scoring 100/100 across all four Lighthouse categories.',
    tags: ['Performance', 'Accessibility', 'SEO'],
  },
];

export const education: EducationEntry[] = [
  {
    id: 'enpei',
    qualification: 'DUPCS, Mathematics and Computer Science',
    institution: 'ENPEI, Algeria',
    period: '2022 — 2025',
    note: 'Three-year preparatory engineering programme',
  },
  {
    id: 'emp',
    qualification: 'Computer Science Engineering Studies',
    institution: 'Military Polytechnic School (EMP)',
    period: '2025 — 2026',
    note: 'First year · not completed',
  },
];

export const experienceNote =
  'Concurrent dates reflect part-time internships (up to 20 h/week) and independent work across 2026.';
