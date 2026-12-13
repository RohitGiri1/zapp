export type ChapterStatus = 'live' | 'upcoming';

export interface ProposalChapter {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status: ChapterStatus;
  phaseLabel: string;
}

export const HERO_SECTION_ID = 'hero';

export const PROPOSAL_CHAPTERS: ProposalChapter[] = [
  {
    number: '01',
    id: 'customer-experience-today',
    title: 'The Customer Experience Today',
    shortTitle: 'Experience Today',
    subtitle: 'Mapping the six steps of a ZAPP visit — and the gap after guests leave.',
    status: 'live',
    phaseLabel: 'Phase 2 · Storytelling',
  },
  {
    number: '02',
    id: 'untapped-opportunity',
    title: 'The Untapped Opportunity',
    shortTitle: 'Untapped Opportunity',
    subtitle: 'Four growth levers unlocked when existing guests become repeat advocates.',
    status: 'live',
    phaseLabel: 'Phase 2 · Storytelling',
  },
  {
    number: '03',
    id: 'repeat-visit-opportunity',
    title: 'The Repeat Visit Opportunity',
    shortTitle: 'Repeat Visit Loop',
    subtitle: 'Replacing one-off visits with a continuous Visit–Reward–Engage–Refer loop.',
    status: 'live',
    phaseLabel: 'Phase 2 · Storytelling',
  },
  {
    number: '04',
    id: 'physical-to-digital',
    title: 'From Physical Card to Digital Experience',
    shortTitle: 'Card to Digital',
    subtitle: 'Reimagining the existing ZAPP ReFuel Card into a connected mobile account.',
    status: 'live',
    phaseLabel: 'Phase 2 · Storytelling',
  },
  {
    number: '05',
    id: 'the-big-idea',
    title: 'The Big Idea',
    shortTitle: 'The Big Idea',
    subtitle: 'Introducing the next-generation ZAPP mobile companion.',
    status: 'live',
    phaseLabel: 'Phase 2 · Storytelling',
  },
  {
    number: '06',
    id: 'experience-the-app',
    title: 'Meet Your New Digital ZAPP',
    shortTitle: 'App Demo',
    subtitle: 'Interactive prototype of the proposed ZAPP mobile experience.',
    status: 'live',
    phaseLabel: 'Phase 3 · Interactive Demo',
  },
  {
    number: '07',
    id: 'ai-powered-growth',
    title: 'AI-Powered Business Intelligence',
    shortTitle: 'Business Control',
    subtitle: 'Owner SaaS dashboard, AI assistant, campaign automation, and multi-branch control.',
    status: 'live',
    phaseLabel: 'Phase 4 · Business Intelligence',
  },
  {
    number: '08',
    id: 'the-next-chapter',
    title: 'The Next Chapter',
    shortTitle: 'The Road Ahead',
    subtitle: 'Digital ecosystem architecture, proposed roadmap, and direct engineer connect.',
    status: 'live',
    phaseLabel: 'Phase 5 · The Road Ahead',
  },
];
