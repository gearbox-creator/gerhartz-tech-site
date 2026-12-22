/**
 * Photography, Video & Field Work Gallery Data
 * -----------------------------------------------------------------------------
 * HOW TO ADD REAL PHOTOS OR VIDEOS:
 *
 * 1. Local Photos:
 *    - Drop optimized images (.webp, .jpg, or .png) into:
 *        public/media/
 *    - Add an entry below with `imageSrc: '/media/your-photo.webp'`.
 *
 * 2. Video Reels / Live Broadcast Clips (YouTube or Vimeo):
 *    - Add `videoEmbedUrl` using the embed URL format:
 *        YouTube (privacy-enhanced): 'https://www.youtube-nocookie.com/embed/VIDEO_ID'
 *        Vimeo:                      'https://player.vimeo.com/video/VIDEO_ID?dnt=1'
 *    - Videos use a click-to-load facade so zero third-party requests fire until
 *      a visitor explicitly presses play.
 *
 * EXAMPLE ENTRY:
 * {
 *   id: 'ranch-ptp-link-palisade',
 *   title: 'House-to-Shop 60 GHz Wireless Bridge',
 *   category: 'Networks & AV',
 *   location: 'Palisade, NE',
 *   summary: 'Clean mast mount delivering gigabit LAN to a detached shop 1,400 ft away.',
 *   specs: ['60 GHz PtP', 'Outdoor Shielded Cat6', 'Full-Speed Shop Wi-Fi'],
 *   imageSrc: '/media/ranch-ptp-bridge.webp',
 *   imageAlt: 'Point-to-point wireless bridge mounted cleanly on a steel shop roof',
 * },
 *
 * Until real entries are added to `PORTFOLIO_ITEMS`, the gallery automatically
 * renders the architectural Field Work Showcase plates defined below.
 */

export type PortfolioCategory = 'Photography' | 'Videography & Live' | 'Networks & AV';

export const PORTFOLIO_FILTERS: readonly ('All' | PortfolioCategory)[] = [
  'All',
  'Photography',
  'Videography & Live',
  'Networks & AV',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  location?: string;
  year?: string;
  summary: string;
  specs?: string[];
  /** Path relative to public/, e.g. "/media/event-shoot.webp" */
  imageSrc?: string;
  imageAlt?: string;
  /** Optional privacy-enhanced YouTube or Vimeo embed URL */
  videoEmbedUrl?: string;
}

/**
 * Add your real local photos and video reels here.
 * Leave empty to show the architectural showcase plates until media is ready.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [];

export interface FeaturedVideoShowcase {
  badge: string;
  category: PortfolioCategory;
  title: string;
  description: string;
  primaryActionLabel: string;
  primaryActionUrl: string;
  secondaryActionLabel: string;
  secondaryActionUrl: string;
}

export const FEATURED_VIDEO_SHOWCASE: FeaturedVideoShowcase = {
  badge: 'The October Sun · YouTube Channel',
  category: 'Videography & Live',
  title: 'Wedding, Event & Storytelling Videography',
  description:
    'Real Southwest Nebraska weddings, travel films, and event coverage produced under our local creative label, The October Sun—available to watch right now on YouTube.',
  primaryActionLabel: 'Watch Highlight Reel',
  primaryActionUrl: 'https://www.youtube.com/watch?v=mhe2SJ3IXL0',
  secondaryActionLabel: 'Visit @theoctobersun',
  secondaryActionUrl: 'https://www.youtube.com/@theoctobersun',
};

export interface ShowcasePlate {
  id: string;
  code: string;
  category: PortfolioCategory;
  title: string;
  subtitle: string;
  deliverables: string[];
  schematic: 'photography' | 'broadcast' | 'network';
  actionLabel?: string;
  actionUrl?: string;
}

/**
 * Architectural showcase state rendered cleanly when PORTFOLIO_ITEMS is empty.
 */
export const SHOWCASE_PLATES: ShowcasePlate[] = [
  {
    id: 'plate-photography',
    code: 'FIELD-01',
    category: 'Photography',
    title: 'Event, Commercial & Editorial Stills',
    subtitle:
      'Crisp natural-light and controlled-lighting coverage for local businesses, ranches, venues, and community events—graded cleanly and delivered at full resolution.',
    deliverables: ['Full-Resolution Stills', 'Web-Ready Exports', 'Clean Color Grading'],
    schematic: 'photography',
  },
  {
    id: 'plate-broadcast',
    code: 'FIELD-02',
    category: 'Videography & Live',
    title: 'Multi-Cam Live Streams & Promo Reels',
    subtitle:
      'Switched multi-camera event broadcasts with clean audio feeds, graphics overlays, and resilient uplinks—plus short-form promotional video cut for real-world use.',
    deliverables: ['Multi-Cam Switching', 'Board Audio Capture', 'Uplink Redundancy'],
    schematic: 'broadcast',
  },
  {
    id: 'plate-networks',
    code: 'FIELD-03',
    category: 'Networks & AV',
    title: 'Rural Wireless Bridges, Racks & Venue AV',
    subtitle:
      'Weather-sealed P2P/PtMP links between houses, shops, and outbuildings alongside structured racks, practical security hardening, multi-zone audio, and clean commercial TV installations.',
    deliverables: ['P2P / PtMP Links', 'Structured Cabling', 'Venue Displays & Audio'],
    schematic: 'network',
    actionLabel: 'Watch: Network Security Training',
    actionUrl: 'https://www.youtube.com/watch?v=9FNLmJuD4n8',
  },
];
