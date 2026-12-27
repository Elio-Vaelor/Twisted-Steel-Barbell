export const GYM_IMAGES = {
  hero: '/src/assets/images/hero_warehouse_gym_1798367103282.jpg',
  powerlifting: '/src/assets/images/facility_powerlifting_racks_1798367105937.jpg',
  outdoorTurf: '/src/assets/images/facility_outdoor_turf_clean_1798367132364.jpg',
  keycardAccess: '/src/assets/images/facility_keycard_access_1798367104913.jpg',
} as const;

export const GYM_INFO = {
  name: 'Twisted Steel Barbell',
  shortName: 'Twisted Steel',
  tagline: 'Barbell • Kyle, TX',
  address: '1151 Bunton Creek Road, Kyle, TX 78640',
  shortAddress: '1151 Bunton Creek Rd',
  region: 'Serving Kyle & South Austin',
  rating: '4.8',
  reviewCount: '138+',
  memberHours: 'Members: Open 24/7 with Keycard',
  staffedHours: 'Staffed & Day Passes: Mon–Sat 9 AM – 7 PM',
  phonePlaceholder: '(512) 555-0194',
} as const;

export type PassOption =
  | 'Free Day Pass'
  | 'Free Training Session'
  | '$59/mo Open Gym'
  | '$89/mo Strength + Recovery'
  | '$15 Day Pass';

export const PASS_OPTIONS: {
  id: PassOption;
  label: string;
  priceNote: string;
  summary: string;
}[] = [
  {
    id: 'Free Training Session',
    label: 'Free Training Session',
    priceNote: 'Free intro',
    summary: 'Full workout on competition racks and turf during staffed hours.',
  },
  {
    id: 'Free Day Pass',
    label: 'Free Day Pass',
    priceNote: 'First visit free',
    summary: 'Try the floor, specialty bars, and outdoor turf with zero obligation.',
  },
  {
    id: '$59/mo Open Gym',
    label: 'Open Gym',
    priceNote: '$59/mo',
    summary: '24/7 keycard access to main floor, calibrated plates, and outdoor turf.',
  },
  {
    id: '$89/mo Strength + Recovery',
    label: 'Strength + Recovery',
    priceNote: '$89/mo',
    summary: '24/7 access plus unlimited massage chairs, monthly form check, and guest pass.',
  },
  {
    id: '$15 Day Pass',
    label: 'Day Pass',
    priceNote: '$15/day',
    summary: 'Single-visit drop-in. Fee applies toward membership if you join.',
  },
];

export interface FacilityItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: string[];
  accessNote: string;
}

export const FACILITY_ITEMS: FacilityItem[] = [
  {
    id: 'powerlifting-racks',
    kicker: 'Calibrated Steel',
    title: 'Competition Powerlifting & Deadlift Racks',
    description:
      'USPA/IPL-spec combo racks, dedicated oak deadlift platforms, calibrated kilo plates, specialty squat bars, and chalk-friendly lifting zones.',
    image: GYM_IMAGES.powerlifting,
    imageAlt: 'Competition powerlifting combo racks and deadlift platforms with calibrated plates',
    specs: [
      'USPA/IPL-spec adjustable combo racks',
      'Oak deadlift platforms with shock-absorbing rubber edges',
      'Calibrated steel kilogram plates & competition collars',
      'Specialty squat, deadlift, safety squat, and Texas power bars',
      'Open chalk buckets allowed across all lifting platforms',
    ],
    accessNote: 'Included with all memberships and day passes',
  },
  {
    id: 'outdoor-turf',
    kicker: 'Conditioning & Reset',
    title: 'Outdoor Turf & Recovery Massage Chairs',
    description:
      'Push prowler sleds and flip tires on our outdoor Texas turf lane, then decompress in zero-gravity recovery massage chairs post-session.',
    image: GYM_IMAGES.outdoorTurf,
    imageAlt: 'Outdoor conditioning turf lane and dark recovery massage chairs',
    specs: [
      'Dedicated outdoor Texas turf lane for prowler sled pushes',
      'Heavy-duty conditioning tires, farmer carry handles, and battle ropes',
      'Roll-up industrial bay door opening straight to the turf',
      'Zero-gravity full-body recovery massage chairs inside',
      'Open ventilation and dusk-friendly exterior lighting',
    ],
    accessNote: 'Turf included on all plans; unlimited massage chairs on Strength + Recovery',
  },
  {
    id: 'keycard-access',
    kicker: 'Always Open',
    title: '24/7 Keycard Access',
    description:
      'Early-morning 4 AM sessions or midnight PR attempts—scan your member keycard any hour of the year with zero commercial-gym crowds.',
    image: GYM_IMAGES.keycardAccess,
    imageAlt: '24/7 keycard access door at Twisted Steel Barbell',
    specs: [
      '365-day RFID keycard entry for active members',
      'Reinforced matte-black steel entry door with exterior lighting',
      'Dedicated parking steps from the front entrance',
      'Quiet 4 AM–6 AM and late-night training community',
      'No commercial-gym wait lines on squat racks or platforms',
    ],
    accessNote: 'Activate your keycard at 1151 Bunton Creek Rd during staffed hours (Mon–Sat, 9 AM–7 PM)',
  },
];

export interface Testimonial {
  id: string;
  discipline: string;
  quote: string;
  author: string;
  memberSince: string;
  tag: string;
  stars: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'marcus-trevino',
    discipline: 'POWERLIFTER',
    quote:
      '"Moved down to Kyle last year and thought I\'d have to drive into Austin for calibrated plates and a real deadlift bar. Twisted Steel has better racks than most meet venues and zero ego."',
    author: 'Marcus Trevino',
    memberSince: 'Member since 2023',
    tag: '635 LB DL',
    stars: 5,
  },
  {
    id: 'hannah-callahan',
    discipline: 'BODYBUILDING',
    quote:
      '"I train at 5 AM before work and love that the keycard gets me right in. The plate-loaded machines hit angles you can\'t find at big-box gyms, and everyone here actually spots and cheers you on."',
    author: 'Hannah Callahan',
    memberSince: 'Member since 2024',
    tag: '5 AM CREW',
    stars: 5,
  },
  {
    id: 'devon-brooks',
    discipline: 'STRENGTH + RECOVERY',
    quote:
      '"Coaches helped me fix my squat depth in my first week, and finishing heavy leg day with sled pushes on the outdoor turf plus 15 minutes in the massage chairs is unbeatable."',
    author: 'Devon Brooks',
    memberSince: 'Member since 2024',
    tag: 'SOUTH AUSTIN',
    stars: 5,
  },
];

export interface MembershipTier {
  id: string;
  kicker: string;
  badge?: string;
  title: string;
  price: string;
  unit: string;
  features: string[];
  ctaLabel: string;
  passOption: PassOption;
  featured?: boolean;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'open-gym',
    kicker: '24/7 Warehouse Access',
    title: 'Open Gym',
    price: '$59',
    unit: '/mo',
    features: [
      '24/7 keycard entry to main floor',
      'Competition racks & calibrated plates',
      'Outdoor turf & conditioning sleds',
    ],
    ctaLabel: 'Start Open Gym',
    passOption: '$59/mo Open Gym',
  },
  {
    id: 'strength-recovery',
    kicker: 'Most Popular',
    badge: 'Full Access',
    title: 'Strength + Recovery',
    price: '$89',
    unit: '/mo',
    features: [
      'Everything in 24/7 Open Gym',
      'Unlimited recovery massage chairs',
      'Monthly coach form-check & guest pass',
    ],
    ctaLabel: 'Join Strength + Recovery',
    passOption: '$89/mo Strength + Recovery',
    featured: true,
  },
  {
    id: 'day-pass',
    kicker: 'Single Visit Drop-In',
    title: 'Day Pass',
    price: '$15',
    unit: '/day',
    features: [
      'Full-day access to racks & turf',
      'In-town visitors & weekend lifters',
      'Applies toward membership if you join',
    ],
    ctaLabel: 'Get $15 Day Pass',
    passOption: '$15 Day Pass',
  },
];

export const NAV_LINKS = [
  { id: 'facility', label: 'Facility', href: '#facility' },
  { id: 'memberships', label: 'Memberships', href: '#memberships' },
  { id: 'reviews', label: 'Coaches', href: '#reviews' },
  { id: 'location', label: 'Location', href: '#location' },
] as const;

export interface ClaimedPassRecord {
  passOption: PassOption;
  fullName: string;
  contact: string;
  preferredTime: string;
  submittedAt: string;
  confirmationCode: string;
}
