export interface NavLinkItem {
  label: string;
  href: string;
}

export interface CelebrationCategoryItem {
  id: string;
  code: string;
  title: string;
  eventTypeValue: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  isSubmittedAsset?: boolean;
  layoutStyle: 'feature' | 'split' | 'spotlight' | 'pair';
}

export type GalleryFilter =
  | 'All'
  | 'Birthdays'
  | 'Anniversaries'
  | 'Spiritual & Home'
  | 'Special Entries & Themes';

export interface GalleryItem {
  id: string;
  title: string;
  filter: Exclude<GalleryFilter, 'All'>;
  categoryLabel: string;
  caption: string;
  image: string;
  imageAlt: string;
  isAuthenticPhoto?: boolean;
}

export interface VerifiedReview {
  id: string;
  reviewerName: string;
  occasion?: string;
  rating?: number;
  quote: string;
  source?: string;
}

export const BUSINESS_INFO = {
  shortName: 'ASR Events',
  fullName: 'ASR Events and Special Entry and DJ Sound System',
  addressLine1: '17-15-15, Nadar Street,',
  addressLine2: 'Pezzonipet, Vijayawada,',
  addressLine3: 'Andhra Pradesh 520003, India',
  fullAddress:
    '17-15-15, Nadar Street, Pezzonipet, Vijayawada, Andhra Pradesh 520003, India.',
  displayPhone: '+91 95810 91715',
  telHref: 'tel:+919581091715',
  whatsappNumber: '919581091715',
  facebookUrl: 'https://www.facebook.com/konda.akhil.79',
  googleMapsUrl:
    'https://www.google.com/maps/place/ASR+Events+and+special+entry+and+Djsound+system/@16.5221847,80.6063696,15z/data=!4m10!1m2!2m1!1sevent+planners+vijayawada!3m6!1s0x3a35efcf12c91637:0xc348df6db4ab86df!8m2!3d16.5221847!4d80.625424!15sChlldmVudCBwbGFubmVycyB2aWpheWF3YWRhWhsiGWV2ZW50IHBsYW5uZXJzIHZpamF5YXdhZGGSARhldmVudF9tYW5hZ2VtZW50X2NvbXBhbnmaASNDaFpEU1VoTk1HOW5TMFZKUTBGblRVTkpia2xUUkUxQkVBReABAPoBBAgAEDQ!16s%2Fg%2F11rfp49x88',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Celebrations', href: '#celebrations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  locationTag: 'Pezzonipet, Vijayawada · Andhra Pradesh',
  fullBusinessName: BUSINESS_INFO.fullName,
  headline: 'Every Celebration Deserves a Special Entry.',
  supportingLine:
    'From intimate birthday surprises to unforgettable celebrations, we bring your special moments to life.',
  primaryCta: { label: 'Explore Our Celebrations', href: '#celebrations' },
  secondaryCta: { label: 'Plan Your Event', href: '#contact' },
  image: '/src/assets/images/hero_grand_decor_1796715131946.jpg',
  imageAlt:
    'Grand evening celebration stage decorated with warm ivory silk drapery, lush floral arches, and champagne candlelight.',
};

export const ABOUT_CONTENT = {
  eyebrow: 'About Us',
  heading: 'Behind Every Beautiful Celebration',
  paragraphs: [
    'Based in Pezzonipet, Vijayawada, ASR Events and Special Entry and DJ Sound System helps families and hosts transform meaningful occasions into warm, memorable gatherings.',
    'From home room surprises and themed birthday stages to spiritual ceremonies, housewarming welcomes, grand special entries, and DJ sound setups, every arrangement is shaped around your celebration and your guests.',
  ],
  pillars: [
    'Personalised Decorations',
    'Special Entry Setups',
    'DJ Sound Arrangements',
  ],
  image: '/src/assets/images/about_craft_detail_1796715131491.jpg',
  imageAlt:
    'Warm celebratory table styling with brass taper candles, fresh floral arrangements, and folded linen details.',
};

export const CELEBRATION_CATEGORIES: CelebrationCategoryItem[] = [
  {
    id: 'birthday-celebrations',
    code: 'A',
    title: 'Birthday Celebrations',
    eventTypeValue: 'Birthday Celebrations',
    description:
      'Vibrant balloon styling, custom stage backdrops, and themed arrangements crafted for milestones of every age—from cosy home corners to banquet celebrations.',
    highlights: [
      'Birthday stage decorations',
      'Balloon decorations',
      'Themed birthday setups',
      'Personalised birthday arrangements',
    ],
    image: '/src/assets/images/decor_birthday_showcase_1796715131640.jpg',
    imageAlt:
      'Birthday celebration showcase featuring sculptural arches, floral plinths, and warm ambient lighting.',
    layoutStyle: 'feature',
  },
  {
    id: 'anniversary-celebrations',
    code: 'B',
    title: 'Anniversary Celebrations',
    eventTypeValue: 'Anniversary Celebrations',
    description:
      'Heartfelt room transformations, shimmer curtains, balloon garlands, and romantic surprise setups designed to honour couples and shared milestones.',
    highlights: [
      'Romantic anniversary decorations',
      'Room decorations',
      'Surprise anniversary setups',
      'Personalised anniversary arrangements',
    ],
    image: '/assets/aistudio/image_792a1c4a.png',
    imageAlt:
      'Home room 25th anniversary decoration with foil lettering, shimmer backdrop, balloon arch, and warm accent lighting.',
    isSubmittedAsset: true,
    layoutStyle: 'split',
  },
  {
    id: 'spiritual-events',
    code: 'C',
    title: 'Spiritual Events',
    eventTypeValue: 'Spiritual Events',
    description:
      'Respectful, serene floral garlands, traditional brass accents, and dignified stage styling suited for poojas, devotional gatherings, and sacred ceremonies.',
    highlights: [
      'Traditional and spiritual function decorations',
      'Ceremony decorations',
      'Event arrangements',
    ],
    image: '/src/assets/images/decor_special_occasion_1796715134530.jpg',
    imageAlt:
      'Traditional Indian ceremony backdrop with fresh floral garlands, carved ivory arches, and antique brass urulis.',
    layoutStyle: 'pair',
  },
  {
    id: 'housewarming-celebrations',
    code: 'D',
    title: 'Housewarming Celebrations',
    eventTypeValue: 'Housewarming Celebrations',
    description:
      'Warm floral welcomes, thoughtful entrance touches, and home celebration setups that greet family and friends into a new space with grace.',
    highlights: [
      'Housewarming decorations',
      'Welcome arrangements',
      'Personalised home celebration setups',
    ],
    image: '/src/assets/images/about_craft_detail_1796715131491.jpg',
    imageAlt:
      'Warm home celebration table and floral welcome styling bathed in natural light.',
    layoutStyle: 'pair',
  },
  {
    id: 'special-entries',
    code: 'E',
    title: 'Special Entries',
    eventTypeValue: 'Special Entries',
    description:
      'Make the arrival unforgettable. Dramatic, well-timed special entry arrangements and grand walkthrough setups designed to turn heads as the guests of honour walk in.',
    highlights: [
      'Special entry arrangements',
      'Grand celebration entrances',
      'Creative entry setups',
    ],
    image: '/src/assets/images/hero_grand_decor_1796715131946.jpg',
    imageAlt:
      'Grand celebration entrance and floral archway illuminated by candlelight and silk drapery.',
    layoutStyle: 'spotlight',
  },
  {
    id: 'personalised-decorations',
    code: 'F',
    title: 'Personalised Decorations',
    eventTypeValue: 'Personalised Decorations',
    description:
      'Custom colour stories, theme-based stage concepts, and bespoke decor details tailored directly to the occasion and venue layout.',
    highlights: [
      'Custom decoration concepts',
      'Theme-based arrangements',
      'Decorations tailored to the occasion',
    ],
    image: '/src/assets/images/decor_themed_botanical_1796715133115.jpg',
    imageAlt:
      'Bespoke theme-based decoration backdrop with layered drapery, framed foliage, and curated seating.',
    layoutStyle: 'pair',
  },
  {
    id: 'dj-sound-system',
    code: 'G',
    title: 'DJ Sound System',
    eventTypeValue: 'DJ Sound System',
    description:
      'Energetic sound setups and DJ arrangements calibrated for indoor halls, open terraces, and lively evening celebrations across Vijayawada.',
    highlights: [
      'DJ sound arrangements',
      'Sound setup for celebrations and events',
    ],
    image: '/src/assets/images/decor_surprise_candlelight_1796715132272.jpg',
    imageAlt:
      'Atmospheric evening celebration courtyard illuminated with warm string lights and celebratory ambiance.',
    layoutStyle: 'pair',
  },
];

export const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Birthdays',
  'Anniversaries',
  'Spiritual & Home',
  'Special Entries & Themes',
];

/**
 * Portfolio Gallery Items.
 * Note: 'gal-anniversary-room' displays the authentic submitted room decoration photograph.
 * Other entries use clearly labelled replaceable visual assets until additional Google Maps
 * or client project photographs are supplied manually.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-anniversary-room',
    title: '25th Anniversary Home Room Setup',
    filter: 'Anniversaries',
    categoryLabel: 'Anniversary Setup · Submitted Decor Photo',
    caption:
      'Balloon arch, silver shimmer curtain, foil lettering, and uplighting arranged inside a family living room.',
    image: '/assets/aistudio/image_792a1c4a.png',
    imageAlt:
      'Actual 25th Happy Anniversary home room balloon and foil decoration.',
    isAuthenticPhoto: true,
  },
  {
    id: 'gal-special-entry-stage',
    title: 'Grand Celebration Entrance & Floral Arch',
    filter: 'Special Entries & Themes',
    categoryLabel: 'Special Entry · Replaceable Showcase Concept',
    caption:
      'Draped ceiling canopy and candlelit floral archway illustrating grand special entry framing.',
    image: '/src/assets/images/hero_grand_decor_1796715131946.jpg',
    imageAlt:
      'Grand celebration stage and entrance arch draped in ivory silk and florals.',
  },
  {
    id: 'gal-birthday-stage',
    title: 'Milestone Birthday Stage & Plinths',
    filter: 'Birthdays',
    categoryLabel: 'Birthday Setup · Replaceable Showcase Concept',
    caption:
      'Sculpted arch backdrop paired with cake plinths, floral clusters, and warm lanterns.',
    image: '/src/assets/images/decor_birthday_showcase_1796715131640.jpg',
    imageAlt:
      'Birthday stage decoration with cream arch backdrop and cake pedestal.',
  },
  {
    id: 'gal-spiritual-traditional',
    title: 'Traditional Ceremony & Brass Lamp Stage',
    filter: 'Spiritual & Home',
    categoryLabel: 'Spiritual & Ceremony · Replaceable Showcase Concept',
    caption:
      'Floral garlands, carved backdrop panels, and traditional brass lamps for auspicious gatherings.',
    image: '/src/assets/images/decor_special_occasion_1796715134530.jpg',
    imageAlt:
      'Traditional Indian family and spiritual celebration stage with jasmine garlands and brass lamps.',
  },
  {
    id: 'gal-surprise-evening',
    title: 'Candlelit Surprise Canopy Arrangement',
    filter: 'Anniversaries',
    categoryLabel: 'Surprise Setup · Replaceable Showcase Concept',
    caption:
      'Intimate fairy-lit canopy tent with rose petals and lantern glow for evening celebrations.',
    image: '/src/assets/images/decor_surprise_candlelight_1796715132272.jpg',
    imageAlt:
      'Romantic courtyard canopy tent with warm string lights and floral table setting.',
  },
  {
    id: 'gal-themed-backdrop',
    title: 'Custom Theme & Draped Backdrop',
    filter: 'Special Entries & Themes',
    categoryLabel: 'Themed Decor · Replaceable Showcase Concept',
    caption:
      'Coordinated fabric backdrop, geometric framing, and bespoke floral styling.',
    image: '/src/assets/images/decor_themed_botanical_1796715133115.jpg',
    imageAlt:
      'Themed event stage backdrop with geometric gold frames and burgundy seating.',
  },
  {
    id: 'gal-housewarming-welcome',
    title: 'Warm Home Welcome & Table Accent',
    filter: 'Spiritual & Home',
    categoryLabel: 'Housewarming · Replaceable Showcase Concept',
    caption:
      'Inviting floral centrepieces and candlelight details suited for home celebrations.',
    image: '/src/assets/images/about_craft_detail_1796715131491.jpg',
    imageAlt:
      'Home celebration table arrangement with fresh blooms and taper candles.',
  },
];

/**
 * Add verified customer quotations retrieved directly from Google Maps here.
 * Kept empty by default so unverified testimonials are never fabricated.
 */
export const VERIFIED_REVIEWS: VerifiedReview[] = [];

export const EVENT_CATEGORY_OPTIONS = [
  ...CELEBRATION_CATEGORIES.map((c) => c.eventTypeValue),
  'Other Celebration',
];

export interface QualityItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US = {
  eyebrow: 'Our Approach',
  heading: 'Thoughtful Styling for Memorable Gatherings',
  subtext:
    'Every celebration we arrange in Vijayawada balances colour harmony, warm lighting, and attentive setup from welcome entrance to final song.',
  qualities: [
    {
      number: '01',
      title: 'Personalised Themes',
      description:
        'Custom backdrop designs, balloon styling, and colour palettes shaped around the occasion and space.',
    },
    {
      number: '02',
      title: 'Memorable Special Entries',
      description:
        'Creative entrance arrangements crafted to make the arrival of the guests of honour stand out.',
    },
    {
      number: '03',
      title: 'Home & Venue Ready',
      description:
        'Adaptable setups suited for intimate family rooms, housewarmings, spiritual ceremonies, and banquet stages.',
    },
    {
      number: '04',
      title: 'Sound & Atmosphere',
      description:
        'Coordinated lighting and DJ sound arrangements that keep celebrations lively and welcoming.',
    },
  ] as QualityItem[],
};

