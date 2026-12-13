export type DateRangeId = 'today' | '7d' | '30d' | 'custom';
export type BranchId = 'all' | 'ludhiana' | 'branch-02' | 'branch-03';
export type BiTabId =
  | 'overview'
  | 'customers'
  | 'assistant'
  | 'campaigns'
  | 'lifecycle'
  | 'branches';

export interface BranchOption {
  id: BranchId;
  name: string;
  shortName: string;
  statusLabel: string;
  isConceptual: boolean;
  scaleFactor: number;
}

export const DATE_RANGE_OPTIONS: { id: DateRangeId; label: string; factor: number }[] = [
  { id: 'today', label: 'Today', factor: 0.045 },
  { id: '7d', label: 'Last 7 Days', factor: 0.26 },
  { id: '30d', label: 'Last 30 Days', factor: 1 },
  { id: 'custom', label: 'Custom Range', factor: 1.45 },
];

export const BRANCH_OPTIONS: BranchOption[] = [
  {
    id: 'all',
    name: 'All Locations (Simulated Network)',
    shortName: 'All Locations',
    statusLabel: 'Network Demo',
    isConceptual: false,
    scaleFactor: 2.15,
  },
  {
    id: 'ludhiana',
    name: 'Ludhiana Flagship',
    shortName: 'Ludhiana Flagship',
    statusLabel: 'Existing Venue',
    isConceptual: false,
    scaleFactor: 1,
  },
  {
    id: 'branch-02',
    name: 'Future Branch 02 (Conceptual)',
    shortName: 'Future Branch 02',
    statusLabel: 'Conceptual Expansion',
    isConceptual: true,
    scaleFactor: 0.62,
  },
  {
    id: 'branch-03',
    name: 'Future Branch 03 (Conceptual)',
    shortName: 'Future Branch 03',
    statusLabel: 'Conceptual Expansion',
    isConceptual: true,
    scaleFactor: 0.53,
  },
];

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  sublabel: string;
  accent: 'orange' | 'purple' | 'cyan' | 'yellow';
}

export function getDemoKpis(branchId: BranchId, dateRange: DateRangeId): KpiMetric[] {
  const branch = BRANCH_OPTIONS.find((b) => b.id === branchId) ?? BRANCH_OPTIONS[0];
  const range = DATE_RANGE_OPTIONS.find((d) => d.id === dateRange) ?? DATE_RANGE_OPTIONS[2];
  const mult = branch.scaleFactor * range.factor;

  const revenue = Math.round(1840000 * mult);
  const bookings = Math.round(1420 * mult);
  const newCust = Math.round(680 * mult);
  const retCust = Math.round(510 * mult);
  const avgSpend = Math.round(1295 * (branchId === 'ludhiana' ? 1.04 : 0.98));
  const engagementScore = branchId === 'all' ? '68%' : branchId === 'ludhiana' ? '72%' : '64%';

  return [
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: `₹${revenue.toLocaleString('en-IN')}`,
      sublabel: 'DEMO DATA · Wallet + Pass',
      accent: 'orange',
    },
    {
      id: 'bookings',
      label: 'Total Bookings',
      value: bookings.toLocaleString('en-IN'),
      sublabel: 'DEMO DATA · App + Events',
      accent: 'cyan',
    },
    {
      id: 'new-customers',
      label: 'New Customers',
      value: newCust.toLocaleString('en-IN'),
      sublabel: 'DEMO DATA · First Visits',
      accent: 'purple',
    },
    {
      id: 'returning-customers',
      label: 'Returning Customers',
      value: retCust.toLocaleString('en-IN'),
      sublabel: 'DEMO DATA · Repeat Guests',
      accent: 'yellow',
    },
    {
      id: 'avg-spend',
      label: 'Average Customer Spend',
      value: `₹${avgSpend.toLocaleString('en-IN')}`,
      sublabel: 'DEMO DATA · Per Visit',
      accent: 'orange',
    },
    {
      id: 'engagement',
      label: 'Customer Engagement',
      value: engagementScore,
      sublabel: 'DEMO DATA · Offer Open Index',
      accent: 'cyan',
    },
  ];
}

export function getRevenueTrendSeries(branchId: BranchId, dateRange: DateRangeId) {
  const branch = BRANCH_OPTIONS.find((b) => b.id === branchId) ?? BRANCH_OPTIONS[0];
  const range = DATE_RANGE_OPTIONS.find((d) => d.id === dateRange) ?? DATE_RANGE_OPTIONS[2];
  const base = [165, 190, 210, 245, 295, 380, 420];
  const labels =
    dateRange === 'today'
      ? ['11a', '1p', '3p', '5p', '7p', '9p', '11p']
      : dateRange === '7d'
        ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        : ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'];

  return labels.map((label, idx) => ({
    label,
    value: Math.round(base[idx] * branch.scaleFactor * (dateRange === 'today' ? 0.14 : range.factor)),
  }));
}

export function getCustomerGrowthSeries(branchId: BranchId) {
  const branch = BRANCH_OPTIONS.find((b) => b.id === branchId) ?? BRANCH_OPTIONS[0];
  const periods = ['W1', 'W2', 'W3', 'W4', 'W5'];
  const newBase = [120, 138, 145, 160, 175];
  const retBase = [72, 88, 102, 118, 136];

  return periods.map((label, i) => ({
    label,
    newCount: Math.round(newBase[i] * branch.scaleFactor),
    returningCount: Math.round(retBase[i] * branch.scaleFactor),
  }));
}

export function getAttractionPerformance(branchId: BranchId) {
  const branch = BRANCH_OPTIONS.find((b) => b.id === branchId) ?? BRANCH_OPTIONS[0];
  return [
    { name: 'Trampoline', bookings: Math.round(520 * branch.scaleFactor), color: '#ff6b1a' },
    { name: 'VR Gaming', bookings: Math.round(390 * branch.scaleFactor), color: '#8e20ca' },
    { name: 'Bowling', bookings: Math.round(310 * branch.scaleFactor), color: '#2088c8' },
    { name: 'Arcade', bookings: Math.round(440 * branch.scaleFactor), color: '#ffb800' },
  ];
}

export const BOOKING_DISTRIBUTION = [
  { label: 'Online Bookings', share: 48, color: '#ff6b1a' },
  { label: 'Walk-In Visits', share: 34, color: '#8e20ca' },
  { label: 'Event Enquiries', share: 18, color: '#2088c8' },
];

export const RETENTION_TREND = [
  { label: 'M1', rate: 24 },
  { label: 'M2', rate: 28 },
  { label: 'M3', rate: 33 },
  { label: 'M4', rate: 37 },
  { label: 'M5', rate: 41 },
  { label: 'M6', rate: 45 },
];

export interface CustomerSegment {
  id: string;
  name: string;
  demoCount: string;
  description: string;
  suggestedStrategy: string;
  recommendedOffer: string;
  sampleTraits: string[];
  accent: 'orange' | 'purple' | 'yellow' | 'cyan';
}

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    id: 'new',
    name: 'New Visitors',
    demoCount: '680 (Demo)',
    description: 'First-time guests who discovered ZAPP and created a digital pass.',
    suggestedStrategy: 'Send a welcome reward nudge within 48 hours of their first visit.',
    recommendedOffer: 'First-Revisit Bonus Credits on Weekend Slots',
    sampleTraits: ['1 completed visit in sample dataset', 'High attraction curiosity'],
    accent: 'cyan',
  },
  {
    id: 'regular',
    name: 'Regular Visitors',
    demoCount: '510 (Demo)',
    description: 'Customers who frequently experience ZAPP attractions.',
    suggestedStrategy: 'Introduce membership benefits and loyalty milestones.',
    recommendedOffer: 'Tier Unlock: Priority Bowling & Arcade Bonus',
    sampleTraits: ['Repeat weekend visits', 'Active ReFuel wallet usage'],
    accent: 'purple',
  },
  {
    id: 'high-value',
    name: 'High-Value Customers',
    demoCount: '195 (Demo)',
    description: 'Customers with higher cumulative spending in the illustrative dataset.',
    suggestedStrategy: 'Offer exclusive experiences, priority event packages and premium rewards.',
    recommendedOffer: 'VIP Celebration Concierge & Bonus Recharge Tier',
    sampleTraits: ['Higher ReFuel recharge tiers', 'Multi-attraction group spend'],
    accent: 'yellow',
  },
  {
    id: 'inactive',
    name: 'Inactive Customers',
    demoCount: '320 (Demo)',
    description: "Customers who haven't visited within the selected illustrative period.",
    suggestedStrategy: 'Launch a personalized comeback campaign with exclusive offers.',
    recommendedOffer: 'Limited-Period Comeback Adventure Pass',
    sampleTraits: ['Previously active guests', 'No recent park check-in'],
    accent: 'orange',
  },
  {
    id: 'birthday',
    name: 'Birthday Month Customers',
    demoCount: '140 (Demo)',
    description: 'Opted-in members and families with an upcoming birthday month.',
    suggestedStrategy: 'Trigger automated celebration planning reminders 3 weeks prior.',
    recommendedOffer: 'Birthday Month Party Zone & Group Perk',
    sampleTraits: ['High conversion to group bookings', 'Ideal for Party Planner'],
    accent: 'yellow',
  },
  {
    id: 'family-group',
    name: 'Family & Group Customers',
    demoCount: '290 (Demo)',
    description: 'Parents, school friend squads, and corporate team-building organizers.',
    suggestedStrategy: 'Highlight multi-guest combo passes and Food Court bundles.',
    recommendedOffer: 'Squad Combo Pass (Trampoline + Bowling + Snacks)',
    sampleTraits: ['3–8+ visitors per booking', 'Weekend & holiday preference'],
    accent: 'cyan',
  },
];

export interface AiPromptItem {
  id: string;
  question: string;
  summary: string;
  actions: string[];
}

export const AI_SUGGESTED_PROMPTS: AiPromptItem[] = [
  {
    id: 'returning',
    question: 'How did returning customers perform this month?',
    summary:
      'In the illustrative demo dataset, returning visitors represent a steady multi-visit core driven by weekend Trampoline and Bowling repeaters.',
    actions: [
      'Highlight loyalty milestone progress inside the ZAPP wallet screen.',
      'Reward 2nd and 3rd visits with bonus arcade play credits.',
      'Compare repeat booking share after launching member tiers.',
    ],
  },
  {
    id: 'attractions',
    question: 'Which attractions generate the most bookings?',
    summary:
      'In the sample dataset, Trampoline Park and Arcade lead overall volume, while VR Games and Bowling show strong weekend group pairings.',
    actions: [
      'Bundle Trampoline + VR passes during weekday afternoon slots.',
      'Promote Bowling lanes to corporate and group party planners.',
      'Monitor off-peak utilization across Cricket and 360° Theater.',
    ],
  },
  {
    id: 'comeback',
    question: 'Which customers should receive comeback offers?',
    summary:
      'Based on the illustrative demo data, inactive customers (320 sample profiles) represent a strong re-engagement opportunity.',
    actions: [
      'Create a limited-period Weekend Comeback Offer.',
      'Notify eligible opted-in customers via push notification.',
      'Track campaign redemptions inside the Control Center.',
      'Compare repeat bookings after the campaign concludes.',
    ],
  },
  {
    id: 'birthdays',
    question: 'How are birthday event bookings performing?',
    summary:
      'Birthday Month members (140 sample profiles) show high enquiry intent when nudged ahead of their celebration month via the in-app Party Planner.',
    actions: [
      'Enable automatic 21-day pre-birthday celebration reminders.',
      'Pre-fill guest counts and decor add-ons in the mobile enquiry flow.',
      'Follow up structured enquiries through the events desk.',
    ],
  },
  {
    id: 'branches',
    question: 'Compare the performance of different branches.',
    summary:
      'Ludhiana Flagship serves as the primary anchor in this demo, while Future Branch 02 and Future Branch 03 (conceptual examples) model how multi-city revenue and footfall roll up centrally.',
    actions: [
      'Track branch-wise revenue and attraction mix side by side.',
      'Share one unified ZAPP wallet and loyalty identity across cities.',
      'Spot regional attraction preferences before launching promotions.',
    ],
  },
  {
    id: 'weekend',
    question: 'Suggest a campaign for the upcoming weekend.',
    summary:
      'Recommended Demo Play: "Weekend Squad Boost" targeting Family & Group + Inactive segments with pre-booked slot bundles.',
    actions: [
      'Send push alert on Thursday evening for Friday–Sunday slots.',
      'Feature ReFuel recharge bonus visibility at checkout.',
      'Measure pre-booked slots vs walk-in mix on Monday.',
    ],
  },
];

export interface CampaignTemplate {
  id: string;
  name: string;
  trigger: string;
  message: string;
  targetSegment: string;
  demoAudience: number;
  demoSent: number;
  demoOpenRate: string;
  demoRedemptions: number;
  defaultBudget: number;
}

export const CAMPAIGN_TEMPLATES: CampaignTemplate[] = [
  {
    id: 'birthday',
    name: 'BIRTHDAY CAMPAIGN',
    trigger: 'Customer birthday month.',
    message: 'Your birthday deserves an unforgettable celebration at ZAPP!',
    targetSegment: 'Birthday Month Customers',
    demoAudience: 140,
    demoSent: 132,
    demoOpenRate: '74%',
    demoRedemptions: 28,
    defaultBudget: 5000,
  },
  {
    id: 'comeback',
    name: 'COMEBACK CAMPAIGN',
    trigger: 'Customer has not visited for a configurable period.',
    message: 'We miss your adventures! Come back and enjoy something special.',
    targetSegment: 'Inactive Customers',
    demoAudience: 320,
    demoSent: 295,
    demoOpenRate: '58%',
    demoRedemptions: 44,
    defaultBudget: 6500,
  },
  {
    id: 'weekend',
    name: 'WEEKEND CAMPAIGN',
    trigger: 'Upcoming weekend.',
    message: 'Make this weekend more exciting with a ZAPP adventure.',
    targetSegment: 'Regular & Family Visitors',
    demoAudience: 800,
    demoSent: 760,
    demoOpenRate: '64%',
    demoRedemptions: 92,
    defaultBudget: 8000,
  },
  {
    id: 'referral',
    name: 'REFERRAL CAMPAIGN',
    trigger: 'Eligible customer referral activity.',
    message: 'Bring your friends. Share the fun. Earn rewards.',
    targetSegment: 'Regular & High-Value Guests',
    demoAudience: 510,
    demoSent: 480,
    demoOpenRate: '61%',
    demoRedemptions: 63,
    defaultBudget: 4500,
  },
  {
    id: 'new-attraction',
    name: 'NEW ATTRACTION CAMPAIGN',
    trigger: 'Launch of a new experience.',
    message: 'Something exciting is waiting for you at ZAPP.',
    targetSegment: 'All Opted-In Members',
    demoAudience: 1190,
    demoSent: 1120,
    demoOpenRate: '69%',
    demoRedemptions: 115,
    defaultBudget: 10000,
  },
];

export interface LifecycleStage {
  step: string;
  label: string;
  rule: string;
  purpose: string;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '01',
    label: 'CUSTOMER REGISTRATION',
    rule: 'Guest downloads the ZAPP app or scans an in-park QR code to create a digital account.',
    purpose: 'Establishes a direct, owned customer identity beyond one-off walk-ins.',
  },
  {
    step: '02',
    label: 'FIRST VISIT',
    rule: 'Digital pass or attraction booking is scanned at ZAPP entry or counter.',
    purpose: 'Links physical park enjoyment directly to the customer’s digital profile.',
  },
  {
    step: '03',
    label: 'REWARD POINTS EARNED',
    rule: 'After a customer’s first eligible visit, reward points are credited automatically.',
    purpose: 'Gives the guest immediate stored value they want to come back and use.',
  },
  {
    step: '04',
    label: 'PERSONALIZED OFFER',
    rule: 'Configurable inactivity or birthday triggers send a relevant offer notification.',
    purpose: 'Re-engages the customer at the exact moment they are planning a weekend outing.',
  },
  {
    step: '05',
    label: 'SECOND VISIT',
    rule: 'Customer redeems digital offer or pre-books slots before arriving at ZAPP.',
    purpose: 'Converts a one-time visitor into a repeat customer with higher advance spend.',
  },
  {
    step: '06',
    label: 'REFERRAL INVITATION',
    rule: 'Happy repeat guest receives an easy in-app prompt to share their referral code.',
    purpose: 'Lowers acquisition cost by turning satisfied visitors into advocates.',
  },
  {
    step: '07',
    label: 'FRIEND VISITS',
    rule: 'Referred friend visits ZAPP using the welcome pass; both accounts receive bonus perks.',
    purpose: 'Brings new local families and college squads into the ZAPP ecosystem.',
  },
  {
    step: '08',
    label: 'LOYAL CUSTOMER',
    rule: 'Ongoing milestone badges, birthday celebrations, and VIP tiers sustain engagement.',
    purpose: 'Builds long-term retention that compounds as ZAPP scales.',
  },
];

export const MULTI_BRANCH_CAPABILITIES = [
  'Branch-wise revenue',
  'Customer profiles',
  'Bookings',
  'Recharge transactions',
  'Campaigns',
  'Loyalty programs',
  'Staff access & permissions',
  'Attraction performance',
];

export const CENTRAL_PLATFORM_MODULES = [
  'Customer Management',
  'Wallet & Recharge Management',
  'Booking Management',
  'Event Management',
  'Loyalty & Referral Engine',
  'Marketing Automation',
  'Analytics & Reporting',
];

export const AI_FUTURE_POSSIBILITIES = [
  {
    title: 'AI Demand Forecasting',
    description:
      'Estimate expected booking demand using historical data, holidays, weekends and events.',
    tag: 'Proposed Capability',
  },
  {
    title: 'Smart Offer Recommendations',
    description:
      'Suggest relevant offers based on customer engagement and preferences.',
    tag: 'Proposed Capability',
  },
  {
    title: 'Attraction Performance Insights',
    description:
      'Identify popular experiences and potential underutilized capacity.',
    tag: 'Proposed Capability',
  },
  {
    title: 'Event Demand Analysis',
    description:
      'Understand seasonal patterns in birthday and corporate bookings.',
    tag: 'Proposed Capability',
  },
  {
    title: 'Business Query Assistant',
    description:
      'Allow owners to ask business questions in natural language.',
    tag: 'Proposed Capability',
  },
];

export const GROWTH_ENGINE_DRIVERS = [
  {
    number: '01',
    title: 'Higher Customer Engagement',
    mechanism: 'Direct mobile touchpoints keep ZAPP present between weekend visits.',
  },
  {
    number: '02',
    title: 'More Repeat Visit Opportunities',
    mechanism: 'Loyalty milestones, birthday nudges, and comeback offers encourage return trips.',
  },
  {
    number: '03',
    title: 'Better Advance Booking Experience',
    mechanism: 'Pre-booked attraction slots and digital ReFuel top-ups streamline park entry.',
  },
  {
    number: '04',
    title: 'Stronger Referral Ecosystem',
    mechanism: 'Trackable referral codes incentivize guests to bring friends and family.',
  },
  {
    number: '05',
    title: 'Scalable Multi-Location Management',
    mechanism: 'Centralized owner controls support new ZAPP branches with one shared account.',
  },
];
