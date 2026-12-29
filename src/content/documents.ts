import type { ProfessionalDocument, Recommendation } from '../types';

export const documentsSection = {
  eyebrow: 'Professional recognition',
  title: 'Endorsement & credentials',
  intro:
    'Recommendations and official records from the teams I have worked with — kept as the original signed PDFs, ready to open or download.',
};

export const documents: ProfessionalDocument[] = [
  {
    id: 'certificate',
    title: 'Internship Certificate',
    kicker: 'IndieKidz GmbH · Official record',
    description:
      'Confirms the successful completion of a part-time Full-Stack Developer internship at IndieKidz GmbH from 11 September to 10 December 2026 (up to 20 hours per week). Signed by Rohit Turambekar, Managing Director.',
    fileHref: '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
    downloadName: 'Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
    fileMeta: 'PDF · 2 pages · 466 KB',
    facts: [
      { label: 'Issuer', value: 'IndieKidz GmbH, Berlin' },
      { label: 'Signed by', value: 'Rohit Turambekar, Managing Director' },
      { label: 'Issued', value: '11 December 2026' },
      { label: 'Languages', value: 'English & German' },
    ],
    pages: [
      {
        label: 'English',
        src: '/images/documents/preview-certificate-1-lg.webp',
        srcSmall: '/images/documents/preview-certificate-1-sm.webp',
        width: 1075,
        height: 1445,
        alt: 'Page 1 of the IndieKidz GmbH internship certificate, in English, signed by Rohit Turambekar.',
      },
      {
        label: 'Deutsch',
        src: '/images/documents/preview-certificate-2-lg.webp',
        srcSmall: '/images/documents/preview-certificate-2-sm.webp',
        width: 1075,
        height: 1445,
        alt: 'Page 2 of the IndieKidz GmbH internship certificate, in German (Praktikumszeugnis).',
      },
    ],
  },
  {
    id: 'recommendation',
    title: 'Recommendation Letter',
    kicker: 'Rohit Turambekar · Founder & Managing Director',
    description:
      'A full letter of recommendation from IndieKidz GmbH covering ownership, technical judgment and collaboration across development, design and QA — including the work delivered on Occibo.',
    fileHref: '/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
    downloadName: 'Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
    fileMeta: 'PDF · 1 page · 195 KB',
    facts: [
      { label: 'Issuer', value: 'IndieKidz GmbH, Berlin' },
      { label: 'Signed by', value: 'Rohit Turambekar, Founder & Managing Director' },
      { label: 'Dated', value: '19 December 2026' },
    ],
    pages: [
      {
        label: 'Letter',
        src: '/images/documents/preview-recommendation-lg.webp',
        srcSmall: '/images/documents/preview-recommendation-sm.webp',
        width: 1100,
        height: 1424,
        alt: 'Letter of recommendation from Rohit Turambekar of IndieKidz GmbH, dated 19 December 2026.',
      },
    ],
  },
  {
    id: 'cv',
    title: 'Curriculum Vitae',
    kicker: 'Merouane Belmokhtar · English',
    description:
      'The current one-page CV: positioning, experience, selected project, technical skills, education, languages and volunteering.',
    fileHref: '/documents/Merouane-Belmokhtar-CV.pdf',
    downloadName: 'Merouane-Belmokhtar-CV.pdf',
    fileMeta: 'PDF · 1 page · 51 KB',
    facts: [
      { label: 'Positioning', value: 'Full-Stack Product Engineer' },
      { label: 'Updated', value: 'December 2026' },
      { label: 'Format', value: '1 page · PDF' },
    ],
    pages: [
      {
        label: 'CV',
        src: '/images/documents/preview-cv-lg.webp',
        srcSmall: '/images/documents/preview-cv-sm.webp',
        width: 1075,
        height: 1521,
        alt: 'Curriculum Vitae of Merouane Belmokhtar, Full-Stack Product Engineer.',
      },
    ],
  },
];

export const recommendation: Recommendation = {
  quote:
    'His willingness to learn, reliability, and commitment to delivering quality work made him a valuable member of our engineering team.',
  emphasis: 'I recommend him without hesitation for future employment opportunities.',
  author: 'Rohit Turambekar',
  role: 'Founder & Managing Director',
  org: 'IndieKidz GmbH · Berlin',
  date: '19 December 2026',
  sourceLabel: 'Letter of Recommendation',
};

export const recommendationSupporting =
  'He demonstrated sound technical judgment, took initiative in resolving technical issues, and showed a genuine interest in understanding the product beyond his assigned tasks.';
