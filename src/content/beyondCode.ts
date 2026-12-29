import type { BeyondCodeCard, LanguageSkill } from '../types';
import { enginTestimonial } from './recommendations';

export const beyondCodeIntro =
  'The work is technical, but the motivation is human: understanding people, explaining complex systems, and building tools that leave something better behind.';

export const beyondCodeCards: BeyondCodeCard[] = [
  {
    id: 'engin',
    kicker: 'ENGin · Volunteering',
    title: 'English Conversation Mentor',
    tone: 'sage',
    body: 'Since May 2026 I have spent 40+ hours and more than 20 one-to-one sessions mentoring three Ukrainian students in English conversation — building confidence, fluency and connection across borders, one weekly conversation at a time.',
    meta: ['40+ hours', '3 Ukrainian students', 'May 2026 — Present'],
    testimonial: enginTestimonial,
  },
  {
    id: 'meaningful-tech',
    kicker: 'Meaningful technology',
    title: 'Tools that leave something better',
    tone: 'paper',
    body: 'I am drawn to software that changes what someone can do. ClimateCraft turns CO₂ into consequences you feel while playing; Wenari gives people clarity over their own money. The domain matters as much as the stack — and I like working where both are hard.',
  },
  {
    id: 'curiosity',
    kicker: 'Curiosity & languages',
    title: 'Beneath the abstractions',
    tone: 'paper',
    body: 'I started with C because I wanted to know what happens underneath. That same curiosity now has me reading Rust, SWC and compiler internals — and learning German so I can collaborate more naturally with teams across Europe.',
  },
];

export const languages: LanguageSkill[] = [
  { name: 'Arabic', level: 'C2', note: 'Native' },
  { name: 'English', level: 'C1', note: 'Professional' },
  { name: 'French', level: 'A2' },
  { name: 'German', level: 'A2', note: 'Learning' },
];
