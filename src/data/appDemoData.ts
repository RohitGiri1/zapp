import zappAdventureImg from '../assets/zapp-adventure.webp';
import zappArcadeImg from '../assets/zapp-arcade.webp';
import zappBowlingImg from '../assets/zapp-bowling.webp';
import zappTrampolineImg from '../assets/zapp-trampoline.webp';
import zappVrPodImg from '../assets/zapp-vr-pod.jpg';

export type AppScreenId =
  | 'home'
  | 'wallet'
  | 'explore'
  | 'events'
  | 'rewards'
  | 'offers'
  | 'profile';

export interface StoryContextItem {
  id: AppScreenId;
  shortLabel: string;
  headline: string;
  ownerValue: string;
  highlightPoints: string[];
}

export interface DemoAttraction {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  priceNote: string;
  priceSource: 'Verified on zappindia.in' | 'Illustrative Estimate';
  duration: string;
  highlights: string[];
}

export interface RechargePlan {
  id: string;
  amount: number;
  gameCredit: number;
  bonusPoints: number;
  totalValue: number;
  badge: string;
  planSource: 'Verified Official Plan' | 'Illustrative Starter Plan' | 'Proposed Promotional Plan';
}

export interface DemoTransaction {
  id: string;
  title: string;
  date: string;
  amountLabel: string;
  type: 'credit' | 'debit' | 'bonus';
}

export interface DemoBooking {
  id: string;
  attractionName: string;
  dateLabel: string;
  slotLabel: string;
  visitors: number;
  status: 'Upcoming' | 'Completed';
  ticketCode: string;
  estimatedTotal?: string;
}

export interface DemoNotification {
  id: string;
  category: 'BIRTHDAY SPECIAL' | 'WEEKEND OFFER' | 'COMEBACK OFFER' | 'NEW EXPERIENCE';
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
}

export const APP_STORY_CONTEXT: Record<AppScreenId, StoryContextItem> = {
  home: {
    id: 'home',
    shortLabel: 'Home',
    headline: 'A high-energy digital hub for every ZAPP guest.',
    ownerValue:
      'Brings wallet balance, attraction discovery, offers, and upcoming visits together the moment a customer opens the app.',
    highlightPoints: [
      'Instant visibility into ZAPP credits and reward points',
      'Direct discovery across Trampoline, VR, Bowling, Arcade, and Adventure zones',
      'Prominent offers and upcoming ticket access without searching',
    ],
  },
  wallet: {
    id: 'wallet',
    shortLabel: 'Smart Wallet',
    headline: 'Turn your existing recharge model into a convenient digital experience.',
    ownerValue:
      'Guests check balances, explore verified ReFuel plans, and top up online before stepping into the park — reducing counter queues.',
    highlightPoints: [
      'Supports verified official ZAPP recharge tiers alongside proposed app offers',
      'Clear bonus credit visibility encourages higher-value top-ups',
      'Full transaction transparency in one mobile ledger',
    ],
  },
  explore: {
    id: 'explore',
    shortLabel: 'Explore & Book',
    headline: 'Make planning a ZAPP visit easier before customers arrive.',
    ownerValue:
      'Families and groups browse attractions, pick a date and time slot, and receive an instant QR-style digital ticket.',
    highlightPoints: [
      'Rich visual previews for every ZAPP attraction',
      'Guided 6-step reservation flow built for quick mobile taps',
      'Digital ticket ready at park entry',
    ],
  },
  events: {
    id: 'events',
    shortLabel: 'Party Planner',
    headline: 'Convert celebrations into structured digital enquiries and advance bookings.',
    ownerValue:
      'Captures Birthday, Kitty, and Corporate event interest directly in-app with guest counts, add-ons, and decoration preferences.',
    highlightPoints: [
      'Dedicated categories for Birthdays, Kitty Parties, and Corporate Teams',
      'Interactive add-on & decor customization before enquiry',
      'Structured lead summary ready for your events team',
    ],
  },
  rewards: {
    id: 'rewards',
    shortLabel: 'Rewards & Referrals',
    headline: 'Give customers a reason to return and invite others.',
    ownerValue:
      'Gamified milestones, achievement badges, and one-tap referral codes turn happy guests into repeat visitors and word-of-mouth promoters.',
    highlightPoints: [
      '4 milestone badges from First Visit to ZAPP Superfan',
      'One-tap referral code sharing with live tracking',
      'Proposed reward perks that incentivize off-peak and repeat visits',
    ],
  },
  offers: {
    id: 'offers',
    shortLabel: 'Offers & Alerts',
    headline: 'Reconnect with customers through relevant and timely communication.',
    ownerValue:
      'Proposed engagement triggers bring guests back for birthdays, weekends, new attractions, or after a quiet spell.',
    highlightPoints: [
      'Birthday-month celebration nudges for families',
      'Weekend and comeback offers sent directly to the phone',
      'Interactive unread/read state inside the notification center',
    ],
  },
  profile: {
    id: 'profile',
    shortLabel: 'Profile & Tickets',
    headline: 'Keep every visit, ticket, and preference connected to one account.',
    ownerValue:
      'Gives ZAPP a clean customer identity across bookings, digital passes, visit history, and support.',
    highlightPoints: [
      'Upcoming digital QR tickets and past visit logs',
      'Unified transaction and membership record',
      'Saved attraction preferences for future personalization',
    ],
  },
};

export const DEMO_ATTRACTIONS: DemoAttraction[] = [
  {
    id: 'trampoline',
    name: 'Trampoline Park',
    tagline: 'Open jump arenas, wall climbing & obstacle zones',
    description:
      'High-energy wall-to-wall trampolines, foam zones, and climbing challenges built for kids, teens, and adults.',
    image: zappTrampolineImg,
    priceNote: '₹899 / 1 hour',
    priceSource: 'Verified on zappindia.in',
    duration: '60 mins session',
    highlights: ['Main jump arena', 'Wall climbing zone', 'Grip socks required'],
  },
  {
    id: 'vr-games',
    name: 'VR Games',
    tagline: 'VR Mecha, VR Skiing, VR 360 & 6-seater simulators',
    description:
      'Step into multi-sensory virtual worlds with motion seats, solo thrill rides, and group VR experiences.',
    image: zappVrPodImg,
    priceNote: '₹399 / experience',
    priceSource: 'Verified on zappindia.in',
    duration: '15–20 mins',
    highlights: ['VR 360 & VR Mecha', '6-seater group pod', 'Motion feedback'],
  },
  {
    id: 'bowling',
    name: 'Bowling',
    tagline: 'Four glow-lit lanes with custom patterns & bumpers',
    description:
      'Modern glow-in-the-dark bowling lanes ideal for casual family frames and friendly squad competition.',
    image: zappBowlingImg,
    priceNote: '₹299 / game',
    priceSource: 'Verified on zappindia.in',
    duration: 'Per game frame',
    highlights: ['4 UV-lit lanes', 'Optional kid bumpers', 'Lounge seating'],
  },
  {
    id: 'arcade',
    name: 'Arcade',
    tagline: 'Classic & next-gen arcade machines for all ages',
    description:
      'Racing cabinets, skill games, claw challenges, and high-score favorites powered by your ZAPP play credits.',
    image: zappArcadeImg,
    priceNote: '₹59 – ₹299 / play',
    priceSource: 'Verified on zappindia.in',
    duration: 'Pay-per-play',
    highlights: ['Instant credit tap', 'Multi-player cabinets', 'Family friendly'],
  },
  {
    id: 'adventure-zone',
    name: 'Adventure Zone',
    tagline: 'Bumper cars, Cricket Robo-keeper, Horror & Mirror Maze',
    description:
      'Explore ZAPP’s multi-attraction indoor floor including Bumper Cars, Sports Simulators, 360° Theater, Horror House, and Mirror Maze.',
    image: zappAdventureImg,
    priceNote: 'From ₹199 – ₹449',
    priceSource: 'Illustrative Estimate',
    duration: 'Varies by attraction',
    highlights: ['Cricket & Football arenas', 'Bumper cars & mazes', '360° / 7D / 9D thrills'],
  },
];

export const RECHARGE_PLANS: RechargePlan[] = [
  {
    id: 'plan-500',
    amount: 500,
    gameCredit: 500,
    bonusPoints: 0,
    totalValue: 500,
    badge: 'Quick Starter',
    planSource: 'Illustrative Starter Plan',
  },
  {
    id: 'plan-1500',
    amount: 1500,
    gameCredit: 1000,
    bonusPoints: 200,
    totalValue: 1200,
    badge: 'Official Tier',
    planSource: 'Verified Official Plan',
  },
  {
    id: 'plan-2500',
    amount: 2500,
    gameCredit: 2000,
    bonusPoints: 300,
    totalValue: 2300,
    badge: 'Popular Value',
    planSource: 'Verified Official Plan',
  },
  {
    id: 'plan-3000',
    amount: 3000,
    gameCredit: 3000,
    bonusPoints: 450,
    totalValue: 3450,
    badge: 'App Promo Idea',
    planSource: 'Proposed Promotional Plan',
  },
];

export const INITIAL_TRANSACTIONS: DemoTransaction[] = [
  {
    id: 'tx-1',
    title: 'ReFuel Plan Top-Up',
    date: 'Recent Visit',
    amountLabel: '+₹1,200 credit',
    type: 'credit',
  },
  {
    id: 'tx-2',
    title: 'Trampoline Park (1 hr)',
    date: 'Recent Visit',
    amountLabel: '-₹899',
    type: 'debit',
  },
  {
    id: 'tx-3',
    title: 'Weekend Bonus Points Credited',
    date: 'Recent Visit',
    amountLabel: '+200 pts',
    type: 'bonus',
  },
];

export const INITIAL_BOOKINGS: DemoBooking[] = [
  {
    id: 'bk-101',
    attractionName: 'Bowling · Glow Lane',
    dateLabel: 'This Saturday',
    slotLabel: '05:30 PM (Sample)',
    visitors: 4,
    status: 'Upcoming',
    ticketCode: 'ZAPP-BOWL-4821',
    estimatedTotal: '₹1,196 (Illustrative)',
  },
  {
    id: 'bk-098',
    attractionName: 'Trampoline Park',
    dateLabel: 'Last Sunday',
    slotLabel: '04:00 PM',
    visitors: 2,
    status: 'Completed',
    ticketCode: 'ZAPP-JUMP-3109',
    estimatedTotal: '₹1,798',
  },
];

export const INITIAL_NOTIFICATIONS: DemoNotification[] = [
  {
    id: 'notif-birthday',
    category: 'BIRTHDAY SPECIAL',
    title: 'Birthday Month Celebration Pass',
    message: 'Your special month deserves a special celebration!',
    timeAgo: 'Today',
    read: false,
  },
  {
    id: 'notif-weekend',
    category: 'WEEKEND OFFER',
    title: 'Weekend Adventure Pass',
    message: "Your next adventure is waiting. Explore this weekend's offers.",
    timeAgo: '2d ago',
    read: false,
  },
  {
    id: 'notif-comeback',
    category: 'COMEBACK OFFER',
    title: 'We Missed Your Squad at ZAPP',
    message: "We haven't seen you in a while. Here's something special for your next visit.",
    timeAgo: '5d ago',
    read: false,
  },
  {
    id: 'notif-new',
    category: 'NEW EXPERIENCE',
    title: 'Fresh Thrills in the Arena',
    message: "Discover what's new at ZAPP.",
    timeAgo: '1w ago',
    read: true,
  },
];

export const SAMPLE_REFERRAL_ACTIVITY = [
  { name: 'Riya M.', status: 'Visited ZAPP · Reward Unlocked', reward: '+100 pts' },
  { name: 'Kabir S.', status: 'Account Created · Pending First Visit', reward: 'Pending' },
];

export const PROPOSED_REWARDS_CATALOGUE = [
  {
    id: 'rew-arcade',
    title: 'Bonus Arcade Play Credit',
    cost: 150,
    note: 'Proposed reward · Redeemable on arcade games',
  },
  {
    id: 'rew-bowling',
    title: 'Priority Bowling Lane Pass',
    cost: 250,
    note: 'Proposed reward · Express lane check-in',
  },
  {
    id: 'rew-party',
    title: 'Celebration Dessert Add-On',
    cost: 300,
    note: 'Proposed reward · Valid on party enquiries',
  },
];

export const ACHIEVEMENT_BADGES = [
  { id: 'first', name: 'First Visit', status: 'Unlocked', desc: 'Checked into ZAPP Ludhiana' },
  { id: 'weekend', name: 'Weekend Explorer', status: 'Unlocked', desc: 'Played 2+ park zones' },
  { id: 'regular', name: 'Adventure Regular', status: 'Next Goal', desc: 'Visit 3 times in a season' },
  { id: 'superfan', name: 'ZAPP Superfan', status: 'Tier Goal', desc: 'Refer friends & unlock VIP perks' },
];
