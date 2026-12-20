export type VerifiedFieldFlag = boolean;

export interface ProjectVerifiedMap {
  name: VerifiedFieldFlag;
  url: VerifiedFieldFlag;
  category: VerifiedFieldFlag;
  description: VerifiedFieldFlag;
  features: VerifiedFieldFlag;
  verifiedTech: VerifiedFieldFlag;
  iframeAllowed: VerifiedFieldFlag;
  screenshotDesktop: VerifiedFieldFlag;
  screenshotMobile: VerifiedFieldFlag;
}

export interface ProjectItem {
  index: string;
  slug: string;
  name: string;
  url: string;
  displayUrl: string;
  category: string;
  language: 'English' | 'Indonesian' | 'Bilingual';
  pageTitle: string;
  httpStatus: number;
  xFrameOptions: string | null;
  cspFrameAncestors: string | null;
  serverHeader: string | null;
  description: string;
  features: string[];
  verifiedTech: string[];
  iframeAllowed: boolean;
  screenshotDesktop1440: string | null;
  screenshotDesktop800: string | null;
  screenshotMobile640: string | null;
  screenshotMobile390: string | null;
  layoutVariant:
    | 'split-desktop-overlap'
    | 'dark-inverted-rail'
    | 'wide-editorial-center'
    | 'sticky-narrative-stack'
    | 'royal-dominant-frame'
    | 'baseline-offset-pair'
    | 'dark-gallery-spread'
    | 'mobile-first-asymmetric'
    | 'closing-monument';
  /** Audit note documenting what was directly confirmed during Phase 0. */
  auditNote: string;
  verified: ProjectVerifiedMap;
}

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    slug: 'senapati',
    name: 'SENAPATI',
    url: 'https://senapati-api.newladang588.workers.dev/',
    displayUrl: 'senapati-api.newladang588.workers.dev',
    category: 'Coffee Shop & Dining',
    language: 'English',
    pageTitle: 'Senapati Coffee & Space — Rangkasbitung',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Digital menu, ordering experience, and cafe management site for Senapati Coffee & Space in Rangkasbitung, featuring signature plates, botanical tea infusions, and matcha selections.',
    features: [
      'Digital menu & ordering cart (table or takeaway)',
      'Dedicated Signatures, Tea & Matcha, and Full Cafe Menu sections',
      'Original menu sheet browser',
      'Admin navigation entry visible in header',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/senapati-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/senapati-desktop-800.webp',
    screenshotMobile640: '/screenshots/senapati-mobile-640.webp',
    screenshotMobile390: '/screenshots/senapati-mobile-390.webp',
    layoutVariant: 'split-desktop-overlap',
    auditNote: 'HTTP 200 verified. No X-Frame-Options or CSP frame-ancestors headers present.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '02',
    slug: 'sudut-kota-coffee-shop',
    name: 'SUDUT KOTA COFFEE SHOP',
    url: 'https://sudut-kota-cafe.newladang588.workers.dev',
    displayUrl: 'sudut-kota-cafe.newladang588.workers.dev',
    category: 'Coffee Shop & Space',
    language: 'Indonesian',
    pageTitle: 'Sudut Kota Coffee & Space — Kopi, Ruang & Pemesanan Digital',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Website and direct digital ordering experience for Sudut Kota Coffee & Space, presenting specialty coffee, mocktails, pasta, and space storytelling without requiring account login.',
    features: [
      'Direct dine-in and takeaway ordering without login',
      'Signature coffee & pasta showcase catalog',
      'Order tracking navigation (Lacak) and cart',
      'Space gallery and About story sections',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/sudut-kota-coffee-shop-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/sudut-kota-coffee-shop-desktop-800.webp',
    screenshotMobile640: '/screenshots/sudut-kota-coffee-shop-mobile-640.webp',
    screenshotMobile390: '/screenshots/sudut-kota-coffee-shop-mobile-390.webp',
    layoutVariant: 'dark-inverted-rail',
    auditNote: 'HTTP 200 verified. All 19 rendered images loaded cleanly during audit.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '03',
    slug: 'nirwana-river-cafe-resto',
    name: 'NIRWANA RIVER CAFE & RESTO',
    url: 'https://nirwanarivercafe.my.id',
    displayUrl: 'nirwanarivercafe.my.id',
    category: 'Cafe & Family Restaurant',
    language: 'Indonesian',
    pageTitle: 'Nirwana River Cafe & Resto — Cipanas, Lebak',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'nginx/1.24.0 (Ubuntu)',
    description:
      'Official website and QR table ordering system for Nirwana River Cafe & Resto in Cipanas, Lebak, showcasing grill & shabu packages, liwet sets, and riverside ambiance.',
    features: [
      'QR table ordering system & shopping cart',
      'Categorized menu with 104 listed items and package stock counts',
      'Installable PWA manifest & registered service worker',
      'Gallery, location hours, and Admin navigation entry',
    ],
    verifiedTech: ['Nginx', 'Express.js', 'React', 'Vite', 'Tailwind CSS', 'PWA', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/nirwana-river-cafe-resto-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/nirwana-river-cafe-resto-desktop-800.webp',
    screenshotMobile640: '/screenshots/nirwana-river-cafe-resto-mobile-640.webp',
    screenshotMobile390: '/screenshots/nirwana-river-cafe-resto-mobile-390.webp',
    layoutVariant: 'wide-editorial-center',
    auditNote: 'HTTP 200 verified. Response headers confirm Nginx reverse proxy and Express.js backend.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '04',
    slug: 'omah-mie-fusion-culinary',
    name: 'OMAH MIE FUSION CULINARY',
    url: 'https://omah-mie-fusion-culinary.ai.studio',
    displayUrl: 'omah-mie-fusion-culinary.ai.studio',
    category: 'Fusion Culinary Restaurant',
    language: 'Indonesian',
    pageTitle: 'Omah Mie — Fusion Culinary | Tempat Makan Konsep Rumah Jawa',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'Google Frontend',
    description:
      'Restaurant website for Omah Mie — Fusion Culinary built around a warm Javanese home concept, presenting hot plate noodles, chicken combos, atmosphere photography, and WhatsApp ordering.',
    features: [
      'Complete menu directory with 49 listed options',
      'Order cart with direct WhatsApp order action',
      'Restaurant atmosphere (Suasana) and brand highlights',
      'Location and contact section',
    ],
    verifiedTech: ['Google Fonts', 'Font Awesome', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/omah-mie-fusion-culinary-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/omah-mie-fusion-culinary-desktop-800.webp',
    screenshotMobile640: '/screenshots/omah-mie-fusion-culinary-mobile-640.webp',
    screenshotMobile390: '/screenshots/omah-mie-fusion-culinary-mobile-390.webp',
    layoutVariant: 'sticky-narrative-stack',
    auditNote: 'HTTP 200 verified on Google Frontend without login gate. Bundled static output; framework cannot be verified solely from HTML.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '05',
    slug: 'washo-laundry',
    name: 'WASHO LAUNDRY',
    url: 'https://washo-laundry.newladang588.workers.dev',
    displayUrl: 'washo-laundry.newladang588.workers.dev',
    category: 'Laundry & Garment Care',
    language: 'Indonesian',
    pageTitle: 'WASHŌ LAUNDRY — Kesegaran, Didefinisikan Ulang | Washō Way, Everyday!',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Service website and order portal for Washō Laundry covering precision garment care, dry cleaning, pickup and delivery coverage checks, live order tracking, and commercial linen services.',
    features: [
      'Categorized service & pricing catalog (Wash & Fold, Dry Clean, Shoes, Linen, Commercial)',
      'Order booking without mandatory account signup',
      'Live order status tracking with order code',
      'Courier pickup area checker and Admin login entry',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/washo-laundry-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/washo-laundry-desktop-800.webp',
    screenshotMobile640: '/screenshots/washo-laundry-mobile-640.webp',
    screenshotMobile390: '/screenshots/washo-laundry-mobile-390.webp',
    layoutVariant: 'royal-dominant-frame',
    auditNote: 'HTTP 200 verified. All 12 rendered images loaded cleanly during audit.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '06',
    slug: 'kedai-wulan-merindu',
    name: 'KEDAI WULAN MERINDU',
    url: 'https://kedai-wulan-merindu.newladang588.workers.dev',
    displayUrl: 'kedai-wulan-merindu.newladang588.workers.dev',
    category: 'Sundanese Restaurant',
    language: 'Indonesian',
    pageTitle: 'Kedai Wulan Merindu — Restoran Sunda & Pemesanan Digital',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Digital ordering website, QR table flow, and operations showcase for Kedai Wulan Merindu, a Sundanese saung restaurant in Sipayung, Cipanas, Lebak.',
    features: [
      'QR Code table ordering without account login',
      'Four service modes: dine-in, takeaway, packed, and delivery',
      'Categorized digital menu, restaurant gallery, and location info',
      'Installable PWA web manifest',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'PWA', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/kedai-wulan-merindu-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/kedai-wulan-merindu-desktop-800.webp',
    screenshotMobile640: '/screenshots/kedai-wulan-merindu-mobile-640.webp',
    screenshotMobile390: '/screenshots/kedai-wulan-merindu-mobile-390.webp',
    layoutVariant: 'baseline-offset-pair',
    auditNote: 'HTTP 200 verified. All 15 rendered images loaded cleanly during audit.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '07',
    slug: 'janoor',
    name: 'JANOOR',
    url: 'https://janoor.newladang588.workers.dev',
    displayUrl: 'janoor.newladang588.workers.dev',
    category: 'Modern Editorial Cafe & Dining',
    language: 'Indonesian',
    pageTitle: 'JANNOR — Modern Editorial Café & Dining',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Modern editorial cafe and casual dining experience presenting specialty coffee, signature beverages, digital menu selection, order cart, and dashboard navigation.',
    features: [
      'Brand story, Signature Selection, and Digital Menu sections',
      'Interactive item details and order cart flow',
      'Gallery section (Inside JANNOR)',
      'Dashboard navigation entry in header',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/janoor-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/janoor-desktop-800.webp',
    screenshotMobile640: '/screenshots/janoor-mobile-640.webp',
    screenshotMobile390: '/screenshots/janoor-mobile-390.webp',
    layoutVariant: 'dark-gallery-spread',
    auditNote: 'HTTP 200 verified. Live site renders title "JANNOR" while portfolio listing uses "JANOOR".',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '08',
    slug: 'harmoni-cafe',
    name: 'HARMONI CAFE',
    url: 'https://harmoni-cafe.newladang588.workers.dev/',
    displayUrl: 'harmoni-cafe.newladang588.workers.dev',
    category: 'Coffee Shop & Digital Menu',
    language: 'Indonesian',
    pageTitle: 'Harmoni Kopi — Our Menu',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Interactive digital menu catalog for Harmoni Kopi featuring commercial-style photography, category filtering, live menu search, slide cart, and admin menu management.',
    features: [
      'Interactive 26-item menu across 5 categories with search',
      'Slide-over order cart and item flavor details',
      'Admin menu editor entry visible in interface',
      'Demo price notice transparently displayed on live page',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'Google Fonts', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/harmoni-cafe-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/harmoni-cafe-desktop-800.webp',
    screenshotMobile640: '/screenshots/harmoni-cafe-mobile-640.webp',
    screenshotMobile390: '/screenshots/harmoni-cafe-mobile-390.webp',
    layoutVariant: 'mobile-first-asymmetric',
    auditNote: 'HTTP 200 verified. Live site states demo pricing applies to items beyond Es Kopi Harmoni and Soft Cookies.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
  {
    index: '09',
    slug: 'adagium-caffe-law-firm',
    name: 'ADAGIUM CAFFE LAW FIRM',
    url: 'https://adagium-caffe-law-firm.newladang588.workers.dev/',
    displayUrl: 'adagium-caffe-law-firm.newladang588.workers.dev',
    category: 'Coffee & Law Firm Concept',
    language: 'Bilingual',
    pageTitle: 'ADAGIUM — Coffee & Law Firm | A Thoughtful Blend of Coffee & Ideas',
    httpStatus: 200,
    xFrameOptions: null,
    cspFrameAncestors: null,
    serverHeader: 'cloudflare',
    description:
      'Editorial brand website blending specialty coffee culture with an intellectual law-firm sanctuary, featuring signature selections, curated drink catalog, brand story, and gallery.',
    features: [
      'Signature selections and 20+ curated menu catalog',
      'Brand story, Gallery, and Contact & Location sections',
      'Interactive order cart flow',
      'Bilingual English & Indonesian copy across hero and menu',
    ],
    verifiedTech: ['Cloudflare', 'React', 'Vite', 'Tailwind CSS', 'Google Fonts', 'Font Awesome', 'CSS3'],
    iframeAllowed: true,
    screenshotDesktop1440: '/screenshots/adagium-caffe-law-firm-desktop-1440.webp',
    screenshotDesktop800: '/screenshots/adagium-caffe-law-firm-desktop-800.webp',
    screenshotMobile640: '/screenshots/adagium-caffe-law-firm-mobile-640.webp',
    screenshotMobile390: '/screenshots/adagium-caffe-law-firm-mobile-390.webp',
    layoutVariant: 'closing-monument',
    auditNote: 'HTTP 200 verified. Live site displays preview notice banner with asset mapping guide.',
    verified: {
      name: true,
      url: true,
      category: true,
      description: true,
      features: true,
      verifiedTech: true,
      iframeAllowed: true,
      screenshotDesktop: true,
      screenshotMobile: true,
    },
  },
];

/** Aggregated verified technologies strictly derived from Phase 0 audit across the 9 projects. */
export interface VerifiedTechSummary {
  name: string;
  count: number;
  projectSlugs: string[];
}

export function getVerifiedTechSummary(): VerifiedTechSummary[] {
  const map = new Map<string, string[]>();
  for (const project of PROJECTS) {
    for (const tech of project.verifiedTech) {
      const existing = map.get(tech) || [];
      existing.push(project.slug);
      map.set(tech, existing);
    }
  }
  return Array.from(map.entries())
    .map(([name, projectSlugs]) => ({ name, count: projectSlugs.length, projectSlugs }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export const STUDIO_TOOLBOX = [
  {
    group: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'REST API', 'Authentication', 'SQLite', 'MySQL', 'PostgreSQL'],
  },
  {
    group: 'Development & Deployment',
    items: ['Git', 'GitHub', 'Cloudflare', 'Vercel', 'npm', 'VS Code', 'Google AI Studio', 'Figma', 'Postman'],
  },
] as const;

export const SERVICES = [
  {
    number: '01',
    title: 'Custom Website Development',
    description:
      'Tailored websites built from the ground up around your brand identity, content structure, and practical business workflows rather than rigid templates.',
    featured: true,
    highlights: ['Bespoke layout & typography', 'Responsive desktop & mobile architecture', 'Clean, maintainable frontend code'],
  },
  {
    number: '02',
    title: 'Business Website Development',
    description: 'Clear, structured websites that communicate services, credibility, and direct contact pathways for growing businesses.',
    featured: false,
  },
  {
    number: '03',
    title: 'Restaurant & Cafe Website Development',
    description: 'Digital menus, brand atmosphere showcases, QR table ordering flows, and direct ordering experiences tailored for hospitality venues.',
    featured: false,
  },
  {
    number: '04',
    title: 'Landing Page Development',
    description: 'Focused single-page experiences designed to introduce a product, campaign, or service clearly with direct calls to action.',
    featured: false,
  },
  {
    number: '05',
    title: 'Interactive Website Experiences',
    description: 'Purposeful motion choreography, scroll storytelling, and tactile UI states that guide attention without sacrificing usability.',
    featured: false,
  },
  {
    number: '06',
    title: 'Website UI/UX Design',
    description: 'Visual hierarchy, layout systems, typographic pairing, and mobile-first user journeys planned before production build.',
    featured: false,
  },
  {
    number: '07',
    title: 'Website Optimization',
    description: 'Responsive media sizing, asset delivery cleanup, accessibility refinement, and semantic HTML improvements across devices.',
    featured: false,
  },
  {
    number: '08',
    title: 'Digital Business Solutions',
    description: 'Practical web interfaces connecting customer ordering, status tracking, and content management directly into daily operations.',
    featured: false,
  },
] as const;

export const WORK_PROCESS = [
  {
    step: '01',
    title: 'DISCOVERY',
    description: "Understanding the client's business, objectives, and requirements.",
  },
  {
    step: '02',
    title: 'STRATEGY & DESIGN',
    description: 'Developing the visual direction and user experience.',
  },
  {
    step: '03',
    title: 'DEVELOPMENT',
    description: 'Building the website with attention to functionality and quality.',
  },
  {
    step: '04',
    title: 'TESTING',
    description: 'Reviewing responsiveness, interactions, and performance.',
  },
  {
    step: '05',
    title: 'LAUNCH',
    description: 'Preparing and publishing the finished website.',
  },
] as const;
