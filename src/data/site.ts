export type ScopeCategory =
  | 'Networks & Rural Wireless'
  | 'Live Streaming & Broadcast'
  | 'Photography & Videography'
  | 'Home Theater, Audio & Venue Displays'
  | 'Computers & Systems'
  | 'Custom Apps & Websites'
  | 'Live Training & Public Speaking'
  | 'Scoreboard LAN Venue Pilot';

export const CONTACT_EMAIL = 'shane@gerhartztechnologies.com';

export const SERVICE_AREAS = ['Palisade', 'McCook', 'Imperial', 'Trenton'] as const;

export const SCOPE_CATEGORIES: ScopeCategory[] = [
  'Networks & Rural Wireless',
  'Live Streaming & Broadcast',
  'Photography & Videography',
  'Home Theater, Audio & Venue Displays',
  'Computers & Systems',
  'Custom Apps & Websites',
  'Live Training & Public Speaking',
  'Scoreboard LAN Venue Pilot',
];

export interface ServicePillar {
  code: string;
  title: string;
  scopeCategory: ScopeCategory;
  summary: string;
  highlights: string[];
  icon: 'radio' | 'video' | 'camera' | 'tv' | 'cpu' | 'code' | 'presentation';
  fullWidth?: boolean;
  secondaryLinkLabel?: string;
  secondaryLinkUrl?: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    code: '01',
    title: 'Networks & Rural Wireless',
    scopeCategory: 'Networks & Rural Wireless',
    summary:
      'Prosumer Wi-Fi, house-to-shop and ranch P2P / PtMP wireless bridges, small-business network architecture, practical security hardening, and hands-on staff security awareness training.',
    highlights: [
      'P2P / PtMP Bridges',
      'Ranch & Shop Links',
      'Security Hardening',
      'Staff Security Training',
    ],
    icon: 'radio',
  },
  {
    code: '02',
    title: 'Live Streaming & Broadcast',
    scopeCategory: 'Live Streaming & Broadcast',
    summary:
      'Multi-camera event live streaming for sports, graduations, weddings, churches, and community events—engineered on reliable uplinks so streams stay rock-solid.',
    highlights: ['Multi-Camera Switching', 'Reliable Field Uplinks', 'Sports, Weddings & Churches'],
    icon: 'video',
  },
  {
    code: '03',
    title: 'Photography & Videography',
    scopeCategory: 'Photography & Videography',
    summary:
      'Event coverage, promotional video, commercial and editorial shoots, and clean post-production delivered ready for web, print, and broadcast.',
    highlights: ['Event & Commercial Shoots', 'Promotional Video', 'Clean Post-Production'],
    icon: 'camera',
  },
  {
    code: '04',
    title: 'Home Theater, Audio & Venue Displays',
    scopeCategory: 'Home Theater, Audio & Venue Displays',
    summary:
      'Living-room theaters, multi-zone audio, and commercial bar or venue TV installations wired cleanly and tuned for effortless everyday operation.',
    highlights: ['Home Theaters', 'Multi-Zone Audio', 'Bar & Venue TV Installs'],
    icon: 'tv',
  },
  {
    code: '05',
    title: 'Computers & Systems',
    scopeCategory: 'Computers & Systems',
    summary:
      'Custom workstations, straight-shooting diagnostics, clean local backups, and zero-bloat system migrations built for stability.',
    highlights: ['Custom Workstations', 'Diagnostics & Repair', 'Local Backups & Migrations'],
    icon: 'cpu',
  },
  {
    code: '06',
    title: 'Custom Apps & Websites',
    scopeCategory: 'Custom Apps & Websites',
    summary:
      'Fast, zero-subscription static websites and local-first or offline web applications built to own outright without recurring platform bloat.',
    highlights: ['Static Websites', 'Offline-First Web Apps', 'Built to Own Outright'],
    icon: 'code',
  },
  {
    code: '07',
    title: 'Live Training & Public Speaking',
    scopeCategory: 'Live Training & Public Speaking',
    summary:
      'Custom on-site workshops and public speaking sessions for schools, businesses, and community organizations—tailored to your team\'s real-world environment and anchored by the practical "Securing Your Network Through Your Operators" human-layer approach.',
    highlights: [
      'Schools & Businesses',
      'Custom Workshops',
      'Operator Security Mindset',
      'Public Speaking',
    ],
    icon: 'presentation',
    fullWidth: true,
    secondaryLinkLabel: 'Watch Sample Session',
    secondaryLinkUrl: 'https://www.youtube.com/watch?v=9FNLmJuD4n8',
  },
];

export interface FeaturedBuild {
  name: string;
  url: string;
  domainLabel: string;
  badge: string;
  badgeTone: 'amber' | 'steel';
  icon: 'cpu' | 'layers' | 'book';
  description: string;
  specs: string[];
  secondaryActionLabel?: string;
  secondaryScopeCategory?: ScopeCategory;
}

export const FEATURED_BUILDS: FeaturedBuild[] = [
  {
    name: 'Scoreboard LAN',
    url: 'https://lan-scoreboard.com',
    domainLabel: 'lan-scoreboard.com',
    badge: 'Local Southwest Nebraska Venue Pilot Open',
    badgeTone: 'amber',
    icon: 'cpu',
    description:
      'Offline plug-and-play tournament and bar scoreboard appliance engineered for gyms, pool leagues, darts, and community venues—instant local control with zero cloud dependency or monthly fees.',
    specs: ['Offline LAN Appliance', 'HDMI Display + Mobile Control', 'Zero Monthly Fees'],
    secondaryActionLabel: 'Ask About Venue Pilot',
    secondaryScopeCategory: 'Scoreboard LAN Venue Pilot',
  },
  {
    name: 'Hopewell Creations',
    url: 'https://hopewellcreations.com',
    domainLabel: 'hopewellcreations.com',
    badge: 'Live Offline-First Apps',
    badgeTone: 'steel',
    icon: 'layers',
    description:
      'Ad-free, offline-first web and game-night applications designed for fast loading, clean interfaces, and dependable local play without trackers or subscriptions.',
    specs: ['Ad-Free & Zero Trackers', 'Offline-First Architecture', 'Instant Static Load'],
  },
  {
    name: 'Satori Kairos Library',
    url: 'https://satorikairos.com',
    domainLabel: 'satorikairos.com',
    badge: 'Live Publishing Platform',
    badgeTone: 'steel',
    icon: 'book',
    description:
      "Custom offline-first interactive book reader, cloud-streamed audiobook platform, and real-time Web Audio visual studio—demonstrating what's possible for authors, educators, and creators who want to own their publishing stack without monthly platform fees.",
    specs: ['Offline PWA Reader', 'Cloud Audio Streaming', 'Custom Web Audio'],
  },
];

export interface PrincipleCard {
  number: string;
  title: string;
  description: string;
}

export const HOW_I_WORK: PrincipleCard[] = [
  {
    number: '01',
    title: 'Direct & Straight-Shooting',
    description:
      'You work directly with Shane from the first conversation through installation and handoff—no call centers, no ticket runaround, and plain answers on what is worth doing.',
  },
  {
    number: '02',
    title: 'Built to Own',
    description:
      'Hardware, networks, websites, and local tools engineered to stay yours—zero monthly software lock-in, zero bloated subscriptions, and clean documentation.',
  },
  {
    number: '03',
    title: 'Local & Selective',
    description:
      'Hands-on field work across Palisade, McCook, Imperial, Trenton, and surrounding Southwest Nebraska communities—taking on focused projects where solid craftsmanship counts.',
  },
];
