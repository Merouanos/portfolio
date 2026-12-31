export interface RecruiterFaqItem {
  question: string;
  answer: string;
}

/** Plain third-person summary for agents, structured data and the homepage. */
export const aboutBio =
  'Merouane Belmokhtar is a Full-Stack Product Engineer based in Blida, Algeria (UTC+1). He builds products end to end — from product shape and data model to deployment and post-launch operations. He founded and built Wenari, a money tracker live on the web and Google Play, contributed production frontend, backend and reliability work at Berlin-based IndieKidz GmbH, and built ClimateCraft, a Minecraft climate mod with 400+ organic downloads. He currently works as a Software and Systems Engineer at Project 2042 and is open to remote roles and B2B contracts.';

/** Verified answers shown on the homepage and emitted as FAQPage structured data. */
export const recruiterFaq: RecruiterFaqItem[] = [
  {
    question: 'Who is Merouane Belmokhtar?',
    answer: aboutBio,
  },
  {
    question: 'What does Merouane Belmokhtar do?',
    answer:
      'He is a Full-Stack Product Engineer who builds web and mobile products and the systems behind them. He currently works as a Software and Systems Engineer at Project 2042, is the founder and solo full-stack engineer behind Wenari, and previously worked as a Full-Stack Developer Intern at IndieKidz GmbH and a Product Engineer Intern at Project 2042.',
  },
  {
    question: 'What technologies does Merouane Belmokhtar use?',
    answer:
      'His core stack is TypeScript, React, React Native, Node.js, PostgreSQL, Docker and CI/CD. He also works with Expo, Express, Supabase, Cloudflare, Grafana and AI workflows, and is currently exploring Rust, SWC and compiler internals.',
  },
  {
    question: 'Is Merouane Belmokhtar available for remote work?',
    answer:
      'Yes. He is based in Blida, Algeria (UTC+1), shares the working day with CET, and is open to remote roles and B2B contracts. He has worked remotely with teams in Germany.',
  },
  {
    question: 'How can I contact Merouane Belmokhtar?',
    answer:
      'Email jessemerouane@gmail.com, call +213 562 745 735, or connect on LinkedIn or GitHub. His CV and signed recommendation documents are available at merouanos.com.',
  },
];
