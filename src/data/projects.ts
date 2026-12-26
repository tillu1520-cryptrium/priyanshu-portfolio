export type ProjectCategory = 'apps' | 'ai-systems' | 'upcoming';

export type ProjectStatus = 'live' | 'personal' | 'in-development';

export interface ProjectLinks {
  web?: string;
  androidApk?: string;
  windowsExe?: string;
  github?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  accent: string;
  tags: string[];
  highlights: string[];
  links: ProjectLinks;
  desktopImage?: string;
  desktopAlt?: string;
  mobileImage?: string;
  mobileAlt?: string;
}

export const GITHUB_PROFILE_URL = 'https://github.com/tillu1520-cryptrium';

export const MATHS_MASTER_WEB_URL = 'https://maths-master-studio.vercel.app/';

export const MATHS_MASTER_APK_URL =
  'https://github.com/tillu1520-cryptrium/maths-master-releases/releases/latest/download/MathsMasterStudio.apk';

export const MATHS_MASTER_REPO_URL =
  'https://github.com/tillu1520-cryptrium/maths-master-releases';

export const MATHS_MASTER_RELEASES_API =
  'https://api.github.com/repos/tillu1520-cryptrium/maths-master-releases/releases/latest';

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Interactive Web & Mobile Apps',
    description:
      'Full-stack React, TypeScript & Capacitor apps engineered for 120fps responsiveness across desktop and mobile.',
    tags: ['React 19', 'TypeScript', 'Capacitor', 'PWAs'],
  },
  {
    number: '02',
    title: '3D & Crystal Liquid Glass UI',
    description:
      'Tactile WebGL scenes, Framer Motion choreography, and optical glass interfaces that feel alive.',
    tags: ['WebGL', 'Framer Motion', 'Optical Glass', 'Physics'],
  },
  {
    number: '03',
    title: 'AI Systems & Personal Tools',
    description:
      'Voice-first assistants, local memory vaults, and hardware-connected automation workflows.',
    tags: ['Python', 'Voice AI', 'Arduino', 'Local Vaults'],
  },
  {
    number: '04',
    title: 'Direct Cross-Platform Shipping',
    description:
      'Instant PWAs, signed Android APKs, and lean desktop installers distributed cleanly via GitHub Releases.',
    tags: ['GitHub Releases', 'Android APK', 'Desktop', 'Cloud Sync'],
  },
];

/**
 * Innovation Registry
 * Add any future software, AI build, hardware project, or experiment by appending one object below.
 */
export const INNOVATIONS: ProjectItem[] = [
  {
    id: 'maths-master-studio',
    number: '01',
    title: 'Maths Master Studio',
    badge: 'Flagship · Live',
    tagline: 'Interactive cross-platform engineering mathematics platform.',
    description:
      '574+ verified 4-part solutions, 100+ interactive Live Labs, Spaced-Recall Flashcards, CBT Test Studio, crystal Apple Liquid Glass UI, and Google Cloud Sync — built to feel instant across web, mobile, and desktop.',
    category: 'apps',
    status: 'live',
    featured: true,
    accent: '#FD4B16',
    tags: ['React 19', 'TypeScript', 'Liquid Glass', 'PWA', 'Android APK', 'Cloud Sync'],
    highlights: [
      '574+ verified 4-part step-by-step solutions',
      '100+ interactive Live Labs with real-time controls',
      'Spaced-Recall Flashcards & timed CBT Test Studio',
      'Direct Web PWA, Android APK & Google Cloud Sync',
    ],
    links: {
      web: MATHS_MASTER_WEB_URL,
      androidApk: MATHS_MASTER_APK_URL,
      github: MATHS_MASTER_REPO_URL,
    },
    desktopImage: '/assets/projects/mms-desktop-v220.webp',
    desktopAlt: 'Maths Master Studio v2.2.0 desktop Liquid Glass Spotlight search interface',
    mobileImage: '/assets/projects/mms-mobile-v220.webp',
    mobileAlt: 'Maths Master Studio v2.2.0 mobile interactive Live Labs wave simulation',
  },
  {
    id: 'jarvis-ai-assistant',
    number: '02',
    title: 'J.A.R.V.I.S. AI Assistant',
    badge: 'Personal · AI & Hardware',
    tagline: 'Streaming voice desktop AI with memory vault & hardware node.',
    description:
      'A personal Windows desktop AI assistant uniting low-latency streaming voice, unified long-term memory & PDF vault, safe system actions, an Arduino hardware node, and iPhone Shortcuts continuity.',
    category: 'ai-systems',
    status: 'personal',
    accent: '#E8221C',
    tags: ['Python', 'Streaming Voice', 'PDF Vault', 'Arduino', 'iPhone Shortcuts'],
    highlights: [
      'Low-latency hands-free streaming voice loop',
      'Unified local memory & searchable PDF vault',
      'Safe, permission-gated Windows system actions',
      'Arduino hardware node + iPhone Shortcuts bridge',
    ],
    links: {},
  },
  {
    id: 'multi-subject-studio-suite',
    number: '03',
    title: 'Multi-Subject Studio Suite',
    badge: 'In Development · Roadmap',
    tagline: 'Chemistry, ECLD & Physics standalone apps uniting into one hub.',
    description:
      'Upcoming standalone interactive study applications built on the same high-craft Liquid Glass & simulation engine, architected to unite seamlessly into one cross-platform multi-subject hub.',
    category: 'upcoming',
    status: 'in-development',
    accent: '#B01721',
    tags: ['Chemistry', 'ECLD', 'Physics', 'Interactive Labs', 'Unified Hub'],
    highlights: [
      'Shared 120fps rendering & Liquid Glass design engine',
      'Custom visual labs for Chemistry, ECLD & Physics',
      'Offline-first PWA foundation with unified progress sync',
      'Standalone launches converging into one master suite',
    ],
    links: {},
  },
];
