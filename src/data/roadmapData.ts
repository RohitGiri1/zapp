export const ECOSYSTEM_LAYERS = [
  {
    id: 'customer',
    title: 'CUSTOMER EXPERIENCE',
    accent: 'orange' as const,
    items: [
      'Android Application',
      'iOS Application',
      'Digital Wallet',
      'Online Bookings',
      'Event Planner',
      'Loyalty & Referrals',
    ],
  },
  {
    id: 'intelligence',
    title: 'BUSINESS INTELLIGENCE',
    accent: 'purple' as const,
    items: [
      'Owner Dashboard',
      'Customer Insights',
      'Campaign Management',
      'AI Business Assistant',
      'Performance Analytics',
    ],
  },
  {
    id: 'growth',
    title: 'BUSINESS GROWTH',
    accent: 'cyan' as const,
    items: [
      'Repeat Visit Opportunities',
      'Advance Bookings',
      'Customer Referrals',
      'Multi-Branch Management',
      'Centralized Operations',
    ],
  },
];

export interface RoadmapStage {
  stage: string;
  title: string;
  items: string[];
}

export const PROPOSED_ROADMAP: RoadmapStage[] = [
  {
    stage: 'Stage 01',
    title: 'Discovery & System Planning',
    items: [
      'Understand existing ZAPP card infrastructure',
      'Understand current booking and payment workflows',
      'Identify integration requirements',
      'Finalize product requirements',
    ],
  },
  {
    stage: 'Stage 02',
    title: 'UI/UX & Product Design',
    items: [
      'Finalize Android and iOS application designs',
      'Finalize owner dashboard',
      'Design customer journeys',
      'Validate the experience with stakeholders',
    ],
  },
  {
    stage: 'Stage 03',
    title: 'Core Application Development',
    items: [
      'Customer accounts',
      'Digital wallet integration',
      'Recharge functionality',
      'Attraction booking & event enquiries',
      'Customer profiles',
    ],
  },
  {
    stage: 'Stage 04',
    title: 'Engagement & Intelligence',
    items: [
      'Loyalty and referral system',
      'Push notifications',
      'Campaign management',
      'Customer analytics',
      'AI-assisted insights',
    ],
  },
  {
    stage: 'Stage 05',
    title: 'Testing & Launch',
    items: [
      'Functional testing',
      'Payment and security testing',
      'Android and iOS testing',
      'Owner dashboard testing',
      'Deployment and launch support',
    ],
  },
];

export const TECH_FOUNDATION = [
  {
    layer: 'MOBILE APPLICATION',
    detail: 'Flutter for Android and iOS.',
    accent: 'cyan' as const,
  },
  {
    layer: 'BACKEND',
    detail: 'A scalable backend architecture with secure APIs.',
    accent: 'purple' as const,
  },
  {
    layer: 'DATABASE',
    detail: 'A structured database for customers, bookings, transactions and business data.',
    accent: 'orange' as const,
  },
  {
    layer: 'NOTIFICATIONS',
    detail: 'Firebase Cloud Messaging or an equivalent push notification service.',
    accent: 'yellow' as const,
  },
  {
    layer: 'PAYMENTS',
    detail: 'Integration with an appropriate payment gateway, subject to business and provider requirements.',
    accent: 'orange' as const,
  },
  {
    layer: 'ANALYTICS',
    detail: 'Centralized business analytics and reporting.',
    accent: 'cyan' as const,
  },
  {
    layer: 'AI',
    detail: 'AI-assisted customer insights, campaign recommendations and business query assistance.',
    accent: 'purple' as const,
  },
  {
    layer: 'SECURITY',
    detail: 'Secure authentication, role-based access, protected APIs and appropriate handling of customer information.',
    accent: 'yellow' as const,
  },
];

export const BUSINESS_OPPORTUNITIES = [
  {
    number: '01',
    title: 'RETAIN',
    description: 'Build stronger relationships with existing customers.',
  },
  {
    number: '02',
    title: 'ENGAGE',
    description: 'Connect directly with customers through relevant offers and notifications.',
  },
  {
    number: '03',
    title: 'MONETIZE',
    description: 'Encourage advance bookings, digital recharges and event reservations.',
  },
  {
    number: '04',
    title: 'MULTIPLY',
    description: 'Turn satisfied customers into referral-driven growth opportunities.',
  },
  {
    number: '05',
    title: 'SCALE',
    description: 'Build a centralized digital foundation for future ZAPP locations.',
  },
];
