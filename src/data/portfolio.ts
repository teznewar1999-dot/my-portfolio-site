export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  category: string;
  /** Live client website URL */
  url: string;
  /** Faded background screenshot inside the project card window */
  previewImage: string;
  /** True when the remote site sends X-Frame-Options: SAMEORIGIN / blocks iframe embedding */
  blocksEmbed?: boolean;
  /** Optional short badge shown on the preview backdrop */
  highlight?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface TestimonialItem {
  id: string;
  rating: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

/**
 * Contact & WhatsApp details
 */
export const CONTACT_INFO = {
  email: 'teznewar1999@gmail.com',
  whatsappNumber: '918136060080',
  whatsappUrl: 'https://wa.me/918136060080',
  whatsappMessage: "Hi Tez! I'd like to start a website project.",
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const MARQUEE_ITEMS: string[] = [
  'AI-POWERED SPEED',
  'PREMIUM QUALITY',
  '50% LOWER COST',
  '4+ LIVE DELIVERIES',
  'HIGH CONVERTING UI',
];

export const CTA_MARQUEE_ITEMS: string[] = [
  "LET'S WORK TOGETHER",
  'START YOUR PROJECT',
];

/**
 * Live client projects data array.
 * Note: gaticab.com, sibusangeetacademy.in, and shuttercount.gaticab.com currently send
 * `X-Frame-Options: SAMEORIGIN`, so browsers block direct cross-origin iframe rendering unless
 * that server header is updated. The preview windows handle this gracefully with a crisp
 * card preview + direct "Open Live Site" button and optional "Try Live Window" toggle.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'gaticab',
    name: 'GatiCab Technologies Pvt Ltd',
    description:
      "Assam's first 0% commission ride-hailing platform built for speed, trust, and rider conversions.",
    category: 'Mobility Platform',
    url: 'https://gaticab.com/',
    previewImage: '/images/gaticab-preview.jpg',
    blocksEmbed: true,
    highlight: '0% Commission Ride-Hailing',
  },
  {
    id: 'swargam-sangeet',
    name: 'Swargam Sangeet Academy',
    description:
      'Learn. Practice. Perform. A warm, student-friendly music academy website driving new enrollments.',
    category: 'Education Website',
    url: 'https://sibusangeetacademy.in/',
    previewImage: '/images/swargam-preview.jpg',
    blocksEmbed: true,
    highlight: 'Learn. Practice. Perform.',
  },
  {
    id: 'shuttercount',
    name: 'ShutterCount.com',
    description:
      'AI event photo delivery & studio QR platform crafted for photographers and fast client galleries.',
    category: 'AI SaaS Platform',
    url: 'https://shuttercount.gaticab.com/',
    previewImage: '/images/shuttercount-preview.jpg',
    blocksEmbed: true,
    highlight: 'AI Event Photo Delivery',
  },
  {
    id: 'project-4',
    name: 'Your Project Here',
    description:
      'Need a Professional Website for Your Business? Contact Us Today and Let’s Bring Your Ideas to Life!',
    category: 'Live Slot',
    url: 'https://aapki-site-4.com',
    previewImage: '/images/project4-preview.jpg',
    blocksEmbed: false,
    highlight: 'Upcoming',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Web Design & UI',
    description:
      'Editorial, psychology-driven interfaces designed to earn trust and guide visitors straight to action.',
    tags: ['Custom UI', 'Mobile First', 'Brand Match', 'Figma / Code'],
  },
  {
    number: '02',
    title: 'AI-Powered Development',
    description:
      'Modern AI-accelerated builds shipped in record time with clean React/Next.js code at half the agency cost.',
    tags: ['Fast Delivery', 'SEO Ready', '50% Lower Cost', 'Clean Code'],
  },
  {
    number: '03',
    title: 'High-Converting Landing Pages',
    description:
      'Focused single-page funnels engineered to turn clicks into qualified leads, calls, and bookings.',
    tags: ['Conversion Focus', 'Strong CTAs', 'Lead Capture', 'Speed Tuned'],
  },
  {
    number: '04',
    title: 'Ecommerce Stores',
    description:
      'Sleek, mobile-optimized online storefronts crafted for effortless browsing and higher checkout rates.',
    tags: ['Fast Checkout', 'Mobile First', 'Product UX', 'Analytics Ready'],
  },
];

/**
 * Real client testimonials. Add new reviews here to expand the grid automatically.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'review-1',
    rating: '5.0',
    quote:
      'I contacted several web development agencies, and most of them quoted me more than **$2,500 (approximately ₹2.1–2.5 lakh)** for my website. However, Tez understood my requirements, respected my budget, and delivered exactly the kind of website I wanted without exceeding my budget. The communication was smooth, and I’m really satisfied with the final result. Highly recommended for anyone looking for quality web development at an affordable price!',
    name: 'Sibu Sonar',
    role: 'Founder, Swargam Sangeet Academy',
    initials: 'SS',
  },
];
