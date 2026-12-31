import type { StaticImageData } from 'next/image';

// =============================================================================
// EASY-TO-SWAP PHOTOGRAPHY ASSETS
// Your real event photos are imported below. To add or replace a photo,
// update the import path or swap in a string path from /public/images/.
// =============================================================================
import spaceBirthdayStageImg from '@/Increase_image_quality_f0cf1ee6.png';
import blueBalloonArchEntranceImg from '@/Increase_image_quality_ef3acaf6.png';
import villageThemeStageImg from '@/Increase_image_quality_0eabc0fb.png';
import betterTogetherStageImg from '@/Increase_image_quality_312990a7.png';
import floralRunnerTableImg from '@/Increase_image_quality_dbfd5e80.png';
import peacockBabyShowerImg from '@/Increase_image_quality_cc43ffc8.png';

export type ImageSource = StaticImageData | string;

export type GalleryCategory =
  | 'Engagement & Floral'
  | 'Baby Shower & Traditional'
  | 'Birthdays & Themes';

export interface FeaturedShowcaseItem {
  id: string;
  label: string;
  title: string;
  description: string;
  eventType: EventTypeOption;
  highlights: string[];
  src: ImageSource;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  eventType: EventTypeOption;
  location: string;
  src: ImageSource;
  alt: string;
  aspectClass: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  timeAgo: string;
  meta?: string;
  text: string;
  ownerReply?: string;
  avatarBg: string;
  avatarText: string;
}

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  description: string;
  eventType: EventTypeOption;
  iconName:
    | 'cake'
    | 'party'
    | 'baby'
    | 'candy'
    | 'flower'
    | 'heart';
}

export interface StatCounterItem {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'zap' | 'pricing' | 'theme' | 'clock' | 'calendar';
}

export type EventTypeOption =
  | 'Birthday'
  | 'Baby Shower'
  | 'Engagement'
  | 'Mehndi / Pre-Wedding'
  | 'Anniversary'
  | 'Other';

// =============================================================================
// BUSINESS DETAILS (Edit here to update across the entire website)
// =============================================================================
export const BUSINESS_INFO = {
  name: 'lotus Event',
  localName: 'लोटस इवेंट',
  subtitle: 'Event planner',
  tagline:
    'Elegant birthdays, baby showers, engagements, and themed celebrations in Kalher, Maharashtra.',
  category: 'Event planner',
  rating: '5.0',
  reviewCount: 12,
  phoneDisplay: '076667 88537',
  phoneHref: 'tel:+917666788537',
  whatsappNumber: '917666788537',
  whatsappDefaultMessage:
    'Hello lotus Event! I would like to inquire about event planning and decoration.',
  address:
    'Room no. 03, Sai Sadan building B. Wing, near Vineet Enterprises, Durgesh Park, Kalher, Maharashtra 421302',
  shortAddress: 'Durgesh Park, Kalher, Maharashtra 421302',
  plusCode: '62V8+V3 Kalher, Maharashtra',
  hoursSummary: 'Open 24 hours · Every day',
  isOpen24Hours: true,
  openHour: 0,
  closeHour: 24,
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=62V8%2BV3+Kalher+Maharashtra&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=lotus+Event+Room+no.+03+Sai+Sadan+building+B.+Wing+near+Vineet+Enterprises+Durgesh+Park+Kalher+Maharashtra+421302',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=lotus+Event+Durgesh+Park+Kalher+Maharashtra+421302',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
} as const;

// =============================================================================
// ANIMATED STATS BAR (Edit your years of experience & events completed here)
// =============================================================================
export const STATS_ITEMS: StatCounterItem[] = [
  {
    id: 'rating',
    target: 5.0,
    decimals: 1,
    suffix: ' ★',
    label: 'Google Rating',
    sublabel: 'Consistent 5-star feedback',
  },
  {
    id: 'reviews',
    target: 12,
    suffix: '+',
    label: 'Happy Reviews',
    sublabel: 'Verified Google clients',
  },
  {
    id: 'experience',
    target: 5,
    suffix: '+',
    label: 'Years Experience',
    sublabel: 'Trusted across Kalher',
  },
  {
    id: 'events',
    target: 250,
    suffix: '+',
    label: 'Events Styled',
    sublabel: 'Small & grand functions',
  },
];

// =============================================================================
// WHY CHOOSE US CARDS
// =============================================================================
export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'prompt-service',
    title: 'Prompt & dependable',
    description:
      'Quick responses on call and WhatsApp—even for last-minute mehndi, birthday, or surprise celebrations.',
    iconName: 'zap',
  },
  {
    id: 'fair-pricing',
    title: 'Budget friendly',
    description:
      'Thoughtful, transparent quotes tailored to your celebration size so every function looks stunning within budget.',
    iconName: 'pricing',
  },
  {
    id: 'creative-themes',
    title: 'Innovative themes',
    description:
      'From neon birthday backdrops and baby showers to floral engagement stages, every setup matches your vision.',
    iconName: 'theme',
  },
  {
    id: 'on-time-setup',
    title: 'On-time execution',
    description:
      'Our lotus Event team arrives early and completes every balloon, light, and drape neatly on schedule.',
    iconName: 'clock',
  },
  {
    id: 'open-7-days',
    title: 'Open 24 hours',
    description:
      'Available 24 hours a day, 7 days a week for consultations, theme planning, and last-minute events.',
    iconName: 'calendar',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday', hours: 'Open 24 hours', dayIndex: 1 },
  { day: 'Tuesday', hours: 'Open 24 hours', dayIndex: 2 },
  { day: 'Wednesday', hours: 'Open 24 hours', dayIndex: 3 },
  { day: 'Thursday', hours: 'Open 24 hours', dayIndex: 4 },
  { day: 'Friday', hours: 'Open 24 hours', dayIndex: 5 },
  { day: 'Saturday', hours: 'Open 24 hours', dayIndex: 6 },
  { day: 'Sunday', hours: 'Open 24 hours', dayIndex: 0 },
] as const;

export const EVENT_TYPES: EventTypeOption[] = [
  'Birthday',
  'Baby Shower',
  'Engagement',
  'Mehndi / Pre-Wedding',
  'Anniversary',
  'Other',
];

// =============================================================================
// HERO & SIGNATURE SHOWCASE IMAGES
// =============================================================================
export const HERO_MEDIA = {
  primary: {
    src: betterTogetherStageImg as ImageSource,
    alt: 'White rose and greenery engagement stage with Better Together neon sign, glowing butterfly props, gold grid Edison bulb panels, and beige velvet sofa by lotus Event',
    caption: 'Better Together Floral Stage',
  },
  secondary: {
    src: spaceBirthdayStageImg as ImageSource,
    alt: 'Space and astronaut themed first birthday banquet stage with blue and gold balloon arch, shimmer sequin wall, rocket standees, and lit marquee name by lotus Event',
    caption: 'Space Theme 1st Birthday',
  },
  tertiary: {
    src: peacockBabyShowerImg as ImageSource,
    alt: 'Baby shower stage with floral crescent arch, peacock swing installation, Baby Girl and Baby Boy lit signs, and pastel balloon columns by lotus Event',
    caption: 'Peacock Swing Baby Shower',
  },
};

export const FEATURED_SHOWCASE: FeaturedShowcaseItem[] = [
  {
    id: 'spotlight-engagement',
    label: 'Engagement',
    title: 'White rose floral arch with Better Together neon',
    description:
      'A signature lotus Event couple stage pairing dense white blooms and greenery with warm Edison bulbs, glowing butterfly lamps, gold grid panels, and plush velvet seating.',
    eventType: 'Engagement',
    highlights: ['White rose & greenery arch', 'Better Together neon & butterflies', 'Gold grid panels & warm bulbs'],
    src: betterTogetherStageImg,
    alt: 'White floral engagement arch stage with Better Together neon sign, gold geometric panels, glowing butterflies, and beige sofa',
  },
  {
    id: 'spotlight-birthday',
    label: '1st Birthday',
    title: 'Galaxy & astronaut shimmer sequin birthday stage',
    description:
      'A grand banquet hall first birthday setup featuring blue, white, black, and gold organic balloons, a silver shimmer backdrop, custom rocket and UFO standees, and illuminated marquee letters.',
    eventType: 'Birthday',
    highlights: ['Blue & gold organic balloon arch', 'Shimmer sequin wall & neon sign', 'Astronaut standees & marquee name'],
    src: spaceBirthdayStageImg,
    alt: 'Space themed first birthday stage in a chandelier hall with astronaut cutouts, shimmer sequin backdrop, balloon arch, and PRATHAM 1 marquee lights',
  },
  {
    id: 'spotlight-baby-shower',
    label: 'Baby Shower',
    title: 'Floral crescent & peacock swing baby shower stage',
    description:
      'An eye-catching baby shower backdrop blending a sculpted peacock feather jhula, pastel floral crescent arch, neon Baby Shower sign, and playful Boy & Girl illuminated props.',
    eventType: 'Baby Shower',
    highlights: ['Peacock feather swing centerpiece', 'Pastel floral crescent arch', 'Lit Girl & Boy props with balloons'],
    src: peacockBabyShowerImg,
    alt: 'Grand baby shower stage featuring a floral swing with peacock installation, pink floral crescent arch, and illuminated Boy and Girl signs',
  },
  {
    id: 'spotlight-floral',
    label: 'Floral Display',
    title: 'Lush pink & peach floral runner table setup',
    description:
      'Richly layered pink, red, peach, and cream blossoms arranged seamlessly along a sleek gold table frame paired with tall floral columns and warm candle-style lighting.',
    eventType: 'Engagement',
    highlights: ['Dense mixed rose & bloom runner', 'Sleek gold structural frame', 'Vertical floral pillar & uplights'],
    src: floralRunnerTableImg,
    alt: 'Gold framed floral table arrangement covered in lush pink, red, peach, and white blooms beside a vertical floral column',
  },
];

// =============================================================================
// SERVICES LIST
// =============================================================================
export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'birthday-decorations',
    title: 'Birthday Decorations',
    description:
      'Surprise and milestone birthday setups featuring balloon garlands, neon lights, custom cake stands, and color-coordinated backdrops.',
    eventType: 'Birthday',
    iconName: 'cake',
  },
  {
    number: '02',
    id: 'engagement-setups',
    title: 'Engagement Setups',
    description:
      'Elegant ring ceremony stages with neat floral arches, flowing drapes, plush seating, and warm ambient lighting.',
    eventType: 'Engagement',
    iconName: 'heart',
  },
  {
    number: '03',
    id: 'baby-shower',
    title: 'Baby Shower Decor',
    description:
      'Soft pastel palettes, customized welcome boards, and photo-ready backdrops designed exactly the way your family envisions.',
    eventType: 'Baby Shower',
    iconName: 'baby',
  },
  {
    number: '04',
    id: 'mehndi-pre-wedding',
    title: 'Mehndi & Pre-Wedding',
    description:
      'Vibrant, festive mehndi and haldi backdrops crafted smoothly—even when planned on a tight, short-notice schedule.',
    eventType: 'Mehndi / Pre-Wedding',
    iconName: 'flower',
  },
  {
    number: '05',
    id: 'themed-parties',
    title: 'Themed Party Decor',
    description:
      'A wide collection of creative kids and family themes—jungle safari, pastel rainbow, teddy hot-air balloon, and custom aesthetic setups.',
    eventType: 'Birthday',
    iconName: 'candy',
  },
  {
    number: '06',
    id: 'balloon-lighting',
    title: 'Balloons, Lights & Drapes',
    description:
      'Organic balloon arches, neon signage, fairy curtain lights, and clean fabric draping for small home gatherings or grand halls.',
    eventType: 'Anniversary',
    iconName: 'party',
  },
];

// =============================================================================
// GALLERY IMAGES (All 6 lotus Event setups)
// =============================================================================
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Better Together Floral Engagement Stage',
    category: 'Engagement & Floral',
    eventType: 'Engagement',
    location: 'Kalher',
    src: betterTogetherStageImg,
    alt: 'White rose and greenery engagement arch stage with Better Together neon sign, glowing butterflies, gold grid panels with Edison bulbs, and beige velvet sofa',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-2',
    title: 'Space Theme 1st Birthday Stage',
    category: 'Birthdays & Themes',
    eventType: 'Birthday',
    location: 'Banquet Hall',
    src: spaceBirthdayStageImg,
    alt: 'Astronaut and galaxy first birthday stage with blue, white, black, and gold balloon arch, shimmer sequin backdrop, rocket standees, and PRATHAM 1 marquee letters',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'gal-3',
    title: 'Peacock Swing Baby Shower Setup',
    category: 'Baby Shower & Traditional',
    eventType: 'Baby Shower',
    location: 'Kalher',
    src: peacockBabyShowerImg,
    alt: 'Baby shower stage featuring a peacock feather swing, pastel floral crescent arch with neon sign, balloon columns, and illuminated Girl and Boy props',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'gal-4',
    title: 'Blue & Silver Balloon Welcome Arch',
    category: 'Birthdays & Themes',
    eventType: 'Birthday',
    location: 'Durgesh Park, Kalher',
    src: blueBalloonArchEntranceImg,
    alt: 'Tall blue, light blue, white, and silver balloon arch framing a glass banquet entrance with festive kite and cracker cutouts',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-5',
    title: 'Pink & Peach Floral Runner Display',
    category: 'Engagement & Floral',
    eventType: 'Engagement',
    location: 'Kalher',
    src: floralRunnerTableImg,
    alt: 'Lush pink, red, peach, and cream floral arrangement across a gold-framed table beside a vertical floral column and warm gold lighting',
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'gal-6',
    title: 'Traditional Village Theme Stage',
    category: 'Baby Shower & Traditional',
    eventType: 'Mehndi / Pre-Wedding',
    location: 'Kalher Banquet',
    src: villageThemeStageImg,
    alt: 'Traditional Indian village themed stage with thatched hut backdrop, painted trees, bullock cart, festive cutouts, and green lawn flooring',
    aspectClass: 'aspect-[4/3]',
  },
];

// =============================================================================
// REAL GOOGLE REVIEWS (5.0★ from 12 reviews)
// =============================================================================
export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Verified Google Reviewer',
    timeAgo: '4 months ago',
    text: 'We had a wonderful experience with Lotus Events for the decoration of our son’s first birthday celebration at Madhav Banquet, Kalyan. The decoration was absolutely beautiful and exceeded our expectations. The theme, balloon arrangements…',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-2',
    name: 'Pankaj Kumavat',
    meta: 'Local Guide · 9 reviews · 18 photos',
    timeAgo: 'a year ago',
    text: 'Best theme decor done by lotus events thank you for making our day special very professional team work',
    ownerReply: 'Thank you so much sir 🙏🏼',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-3',
    name: 'Sonali Mishra',
    meta: '5 reviews · 6 photos',
    timeAgo: 'a month ago',
    text: 'Very proffesional, and the decoration was very nice. Guests were asking us about the decoration and overall very nice experience. Highly recommended.',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-4',
    name: 'Sanjana Nilani',
    meta: '2 reviews',
    timeAgo: 'a year ago',
    text: 'Welcome baby decor was the fabulous moment for our family. I will mainly recommend lotus event on every special moment ❤️ and I really like the freshness of flowers decoration.',
    ownerReply: 'thanks you so much 🙏🏼',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-5',
    name: 'Anahu Yadav',
    meta: '3 reviews',
    timeAgo: 'a year ago',
    text: 'Best decoration and both achha karte hai special thanks Lotus team 🔥🔥',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-6',
    name: 'Jyoti Prajapati',
    meta: '5 reviews · 1 photo',
    timeAgo: 'a year ago',
    text: 'One of the best event Lotus Events bahot acha hai me yahi kahugi sab inko hi book karo',
    ownerReply: "Thank you so much ma'am",
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-7',
    name: 'SR EVENTS',
    meta: '1 review',
    timeAgo: 'a year ago',
    text: 'Awesome creativity in decor n perform on time 🤩',
    ownerReply: 'thank you so much ☺️',
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-8',
    name: '62 Tushar Sathe',
    meta: '1 review',
    timeAgo: 'a year ago',
    text: '',
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-9',
    name: 'suyash sathe',
    timeAgo: 'a year ago',
    text: '',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
  {
    id: 'rev-10',
    name: 'laxmi Paswan',
    timeAgo: 'a year ago',
    text: '',
    ownerReply: "thank you so much ma'am 🙏🏼🙏🏼",
    avatarBg: 'bg-[#FDECEC]',
    avatarText: 'text-[#B93838]',
  },
  {
    id: 'rev-11',
    name: 'Nitu Yadav',
    timeAgo: 'a year ago',
    text: '',
    ownerReply: "Thank you so much ma'am 🙏🏼",
    avatarBg: 'bg-[#FEF6E0]',
    avatarText: 'text-[#8F6F10]',
  },
  {
    id: 'rev-12',
    name: 'Niraj Niraj',
    timeAgo: 'a year ago',
    text: '',
    ownerReply: 'Thank you so much 🙏🏼',
    avatarBg: 'bg-[#F3EFEA]',
    avatarText: 'text-[#4B5563]',
  },
];

// =============================================================================
// HELPERS
// =============================================================================
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getInitials(name: string): string {
  const clean = name.split(',')[0].trim().replace(/^\d+\s+/, '');
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'L';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
