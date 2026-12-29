export interface PortfolioTestimonial {
  quote: string;
  author: string;
  role: string;
  links: Array<{
    label: string;
    href: string;
    external?: boolean;
  }>;
}

export const portfolioTestimonials: PortfolioTestimonial[] = [
  {
    quote: 'I recommend him without hesitation for future employment opportunities.',
    author: 'Rohit Turambekar',
    role: 'Founder & Managing Director, IndieKidz GmbH',
    links: [
      {
        label: 'Recommendation letter (PDF)',
        href: '/documents/Merouane-Belmokhtar-IndieKidz-Recommendation-Letter.pdf',
      },
      {
        label: 'Internship certificate (PDF)',
        href: '/documents/Merouane-Belmokhtar-IndieKidz-Internship-Certificate.pdf',
      },
    ],
  },
  {
    quote: 'He combines creativity with execution and consistently delivers results.',
    author: 'Dr.-Ing. Thomas M. Buro',
    role: 'Founder, ReduceCO2Now',
    links: [
      {
        label: 'View recommendation on LinkedIn',
        href: 'https://www.linkedin.com/in/merouane-belmokhtar-a083a2338/',
        external: true,
      },
    ],
  },
];
