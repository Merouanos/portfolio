import type { LinkedInRecommendation, Recommendation } from '../types';

/** Featured signed recommendation from IndieKidz GmbH (original letter in /public/documents). */
export const featuredRecommendation: Recommendation = {
  quote:
    'His willingness to learn, reliability, and commitment to delivering quality work made him a valuable member of our engineering team.',
  emphasis: 'I recommend him without hesitation for future employment opportunities.',
  author: 'Rohit Turambekar',
  role: 'Founder & Managing Director',
  org: 'IndieKidz GmbH · Berlin',
  date: '19 December 2026',
  sourceLabel: 'Letter of Recommendation',
};

export const featuredRecommendationSupporting =
  'He demonstrated sound technical judgment, took initiative in resolving technical issues, and showed a genuine interest in understanding the product beyond his assigned tasks.';

/** Verbatim LinkedIn recommendations shared by the people Merouane worked with. */
export const linkedInRecommendations: LinkedInRecommendation[] = [
  {
    id: 'thomas-buro',
    name: 'Dr.-Ing. Thomas M. Buro',
    role: 'Founder',
    org: 'ReduceCO2Now · Project 2042',
    relationship: 'Managed Merouane directly',
    date: '19 August 2026',
    source: 'LinkedIn recommendation',
    excerpt:
      'After joining the team, he developed the first playable version of the ClimateCraft Minecraft mod within just two weeks, allowing us to begin testing and gathering feedback far earlier than expected.',
    highlight:
      'I would confidently recommend Merouane to any organization looking for a talented and dedicated game developer, software developer, or technical project contributor. He combines creativity with execution and consistently delivers results.',
    paragraphs: [
      'I have had the pleasure of working with Merouane Belmokhtar on our Minecraft-based climate education project, ClimateCraft, as part of the ReduceCO2Now initiative.',
      'Merouane has demonstrated exceptional commitment, technical capability, and creativity throughout the project. After joining the team, he developed the first playable version of the ClimateCraft Minecraft mod within just two weeks, allowing us to begin testing and gathering feedback far earlier than expected.',
      'Since then, he has continued to improve the mod and successfully delivered the current release version, which has been published online and has already achieved more than 100 downloads. His ability to transform ideas into a working product quickly while maintaining quality has been impressive.',
      'What stands out most is his collaborative approach. Merouane worked closely with me to refine the detailed game specification, translating concepts into practical game mechanics and features. At the same time, he contributed his own creative ideas, including the design and implementation of the unique "Hunter" character, which added additional depth and personality to the game.',
      'Beyond his technical skills, Merouane consistently shows initiative, reliability, and enthusiasm. He is highly motivated to contribute not only to ClimateCraft but also to other software and game development projects within our organization. His willingness to learn, experiment, and take ownership of challenging tasks makes him a valuable team member.',
      'I would confidently recommend Merouane to any organization looking for a talented and dedicated game developer, software developer, or technical project contributor. He combines creativity with execution and consistently delivers results.',
      'I look forward to continuing our collaboration on future projects.',
    ],
  },
  {
    id: 'kostiantyn-popov',
    name: 'Kostiantyn Popov',
    role: 'Data Science Student',
    org: 'Comenius University',
    relationship: 'English conversation partner through ENGin',
    date: '25 September 2026',
    source: 'LinkedIn recommendation',
    excerpt:
      'Every one of our meetings was full of kindness, patience, and readiness to adapt to my requests, questions, and problems. He demonstrated exceptional skills in helping and teaching me.',
    highlight:
      'I was really surprised by the amount of energy he has and his willingness to work on multiple things simultaneously on a voluntary basis. It shows how much good he does and how self-sacrificing he is. I believe every organization needs this type of person.',
    paragraphs: [
      'Merouane has been my English conversation partner through ENGin since June 2026. ENGin is a nonprofit organization that connects Ukrainians with English-speaking volunteers from around the world for online English conversation practice and cross-cultural exchange. Over the time we worked together, Merouane helped me a lot with my English. I gained confidence and received support and space to practice my speaking. He demonstrated exceptional skills in helping and teaching me. Every one of our meetings was full of kindness, patience, and readiness to adapt to my requests, questions, and problems.',
      "When we started our classes, my English was really far from the level I wanted. Merouane began our acquaintance by asking me about my English, what I wanted to do, and which areas of the language he should cover. Because of this step, we were able to create a plan and know the approximate structure of our meetings. I really appreciated this, because many teachers would probably just give me their materials, topics, and exercises, but Merouane did it differently. He adapted to me and thought about our future system. Thanks to that, we didn't waste our time and resources.",
      "I also want to share the atmosphere of our meetings. Merouane always cheered me on when I spoke English. When I made a mistake, he was never angry or irritated. He calmly explained it, and then we moved forward. Every minute I was encouraged to talk. We spoke about different topics, ranging from Ukrainian history and culture to tourism in Merouane's home country, Algeria, and even visa accessibility across countries. It was really good practice for me. I didn't read boring books about vocabulary for school or house-related topics. We spoke about lively and interesting subjects. These were conversations that could really happen in my future. My buddy is aware of each of these topics, and we spent useful hours not only in terms of English, but also in terms of self-education.",
      "I also want to mention that Merouane has a very strong skill in time management. He regularly reminded me about our meetings. He combined his university studies, work on other projects, and this program. He didn't even restrict our session time — we once spoke for up to 2 hours.",
      'Speaking of his other projects, I want to add that Merouane has good presentation skills. Sometimes we talked about his other volunteer projects. I noticed that he is genuinely interested in what he does. I also saw that he tries to gather feedback, which shows his commitment to the project itself.',
      'I think I should add that I was really surprised by the amount of energy he has and his willingness to work on multiple things simultaneously on a voluntary basis. It shows how much good he does and how self-sacrificing he is. I believe every organization needs this type of person.',
    ],
  },
];

export const enginTestimonial = {
  quote:
    'Every one of our meetings was full of kindness, patience, and readiness to adapt to my requests, questions, and problems.',
  author: 'Kostiantyn Popov',
  role: 'ENGin student · Comenius University',
};
