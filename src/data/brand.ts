export interface BrandAttraction {
  id: string;
  name: string;
  category: string;
  summary: string;
  priceLabel?: string;
}

export const ZAPP_BRAND = {
  name: 'ZAPP India',
  tagline: 'INTO THE FUN',
  website: 'https://zappindia.in/',
  city: 'Ludhiana, Punjab',
  address: 'S City Rd, opp. Shri Ram Global School, Ludhiana, Punjab 142027',
  hours: '11:00 AM – 11:00 PM (Daily)',
  contactPhone: '9559551550',
  contactEmail: 'Info@zappindia.in',
  rechargeCardName: 'ReFuel Card',
  eventFormats: ['Birthday Party', 'Corporate Party', 'Kitty Party'] as const,
  observedPalette: {
    primaryPurple: '#8E20CA',
    deepPurple: '#4C1873',
    indigo: '#3D1680',
    deepNavy: '#121147',
    cyanBlue: '#2088C8',
    amberYellow: '#FFB800',
    charcoal: '#282828',
  },
} as const;

export const ZAPP_ATTRACTIONS: BrandAttraction[] = [
  {
    id: 'trampoline',
    name: 'Trampoline Park',
    category: 'Active Play',
    summary: 'Open jump arenas, wall climbing, and obstacle zones built for kids and adults.',
    priceLabel: '₹899 / 1 hr',
  },
  {
    id: 'vr-games',
    name: 'VR Games',
    category: 'Immersive Tech',
    summary: 'VR Mecha, VR Skiing, VR 360, and six-seater multi-player simulator experiences.',
    priceLabel: '₹399',
  },
  {
    id: 'bowling',
    name: 'Bowling Alley',
    category: 'Social Arena',
    summary: 'Four glow-lit lanes with unique lane patterns and family-friendly bumpers.',
    priceLabel: '₹299',
  },
  {
    id: 'arcade-sports',
    name: 'Arcade & Sports Simulators',
    category: 'Gaming & Sports',
    summary: 'Arcade machines, Cricket simulator with Robo-keeper, Football Arena, and Bumper Cars.',
    priceLabel: '₹59 – ₹299',
  },
  {
    id: 'thrill-zones',
    name: '360° / 7D / 9D Theater & Mazes',
    category: 'Thrill & Scare',
    summary: 'Motion theaters alongside the Horror Fun House and Mirror Maze.',
    priceLabel: '₹299 – ₹449',
  },
  {
    id: 'events-dining',
    name: 'Events & Food Court',
    category: 'Celebrations',
    summary: 'Dedicated spaces for Birthday, Corporate, and Kitty parties plus an in-house Food Court.',
  },
];
