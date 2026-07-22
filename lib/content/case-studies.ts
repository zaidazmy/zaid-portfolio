export type CaseCategory =
  | 'AI & Automation'
  | 'Product'
  | 'Full-Stack'
  | 'Brand & Design'

export interface CaseMetric {
  value: string
  label: string
}

export interface CaseStudy {
  slug: string
  title: string
  tagline: string
  kicker: string
  categories: CaseCategory[]
  year: string
  status: 'Live' | 'In progress' | 'Shipped' | 'Released'
  role: string
  timeframe: string
  summary: string
  problem: string
  approach: string
  outcome: string
  contributions: string[]
  highlights: string[]
  metrics: CaseMetric[]
  stack: string[]
  links: { label: string; href: string; external?: boolean }[]
  accent: string
  /** visual mockup archetype rendered by <CaseVisual /> */
  visual: 'app' | 'directory' | 'dashboard' | 'chat' | 'desktop' | 'brand' | 'book'
  /** real cover image (falls back to the mockup when absent) */
  cover?: string
  /** portrait cover (phone screenshots) — shown contained on cards; also drives gallery layout */
  coverPortrait?: boolean
  /** cover image is a wide/landscape banner — centred rather than top-anchored */
  coverWide?: boolean
  /** real screenshots / photos shown in the gallery on the detail page */
  gallery?: string[]
  featured: boolean
  flagship?: boolean
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'hira',
    title: 'Hira',
    tagline: 'A calm, beautiful home for daily faith — my startup.',
    kicker: 'Founder & Creator',
    categories: ['Product', 'Brand & Design', 'AI & Automation'],
    year: '2026',
    status: 'Live',
    role: 'Founder — brand, product & engineering',
    timeframe: '2025 — Present',
    summary:
      'Hira is a nature-driven, deliberate lifestyle brand building calm digital tools for daily faith. Its first product, Ma\'thurat Global, is a free morning & evening adhkar app with authentic translations in eight languages — including Tamil and Sinhala — streaks that build the habit, and hands-free audio.',
    problem:
      'Existing adhkar apps are cluttered, ad-heavy, and English- or Arabic-only — leaving millions of Tamil and Sinhala speakers without a beautiful, trustworthy daily companion. Faith tools rarely feel considered; they feel like utilities.',
    approach:
      'I built Hira as a brand first — an ethos of small, thoughtful drops over hype — then designed the product to match: a restrained palette, editorial typography, offline-first audio, and translations verified for authenticity. I own it end to end: brand strategy, UI/UX, the app, and the marketing site.',
    outcome:
      'Ma\'thurat Global is live and in beta with early testers, the brand site ships at hiracircle.com, and Hira is positioned as an ongoing product studio rather than a one-off app.',
    contributions: [
      'Defined the brand ethos, name, identity system and voice',
      'Designed the full product UX and visual language in Figma',
      'Built the app (React Native / Expo) and marketing site',
      'Authored and verified adhkar translations across 8 languages',
      'Runs the beta programme and go-to-market',
    ],
    highlights: [
      'Morning & evening adhkar with authentic 8-language translations',
      'Streaks and gentle reminders that build the daily wird',
      'Hands-free, flowing audio playback',
      'Free, forever, with no ads',
    ],
    metrics: [
      { value: '8', label: 'Languages' },
      { value: 'Free', label: 'No ads, ever' },
      { value: 'Live', label: 'hiracircle.com' },
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'Brand System', 'Netlify'],
    links: [
      { label: 'Visit hiracircle.com', href: 'https://hiracircle.com', external: true },
      { label: 'Join the beta', href: 'https://hiracircle.com/testers', external: true },
    ],
    accent: '#3DD68C',
    visual: 'app',
    cover: '/images/cases/hira/shot-1.jpg',
    coverPortrait: true,
    gallery: [
      '/images/cases/hira/shot-1.jpg',
      '/images/cases/hira/shot-2.jpg',
      '/images/cases/hira/shot-3.jpg',
      '/images/cases/hira/shot-4.jpg',
    ],
    featured: true,
    flagship: true,
  },
  {
    slug: 'jamath-operations-system',
    title: 'JOS — Jamath Operations System',
    tagline: 'An AI-first operating system for a whole community organisation.',
    kicker: 'Product Architect & Builder',
    categories: ['AI & Automation', 'Full-Stack'],
    year: '2026',
    status: 'In progress',
    role: 'Architecture, product design & build',
    timeframe: '2025 — Present',
    summary:
      'JOS runs an entire community branch from one place: ten department "wings" spanning members, events, finance, tasks, minutes, facilities and more. It is English-first and AI-first — a single ✦ command lets anyone book rooms, record contributions, send reminders or draft reports just by asking.',
    problem:
      'A large volunteer organisation ran on spreadsheets, WhatsApp groups and paper — with members ranging from tech-savvy admins to elderly caretakers. No single tool could serve all of them or keep records honest across ten departments.',
    approach:
      'I designed a role-scoped SPA where the whole UI re-scopes per person, and layered a multi-channel access layer on top — a WhatsApp bot, SMS fallback, kiosk mode and printed outputs — so non-technical members never touch the app. An AI command bar and a photo → OCR → AI minutes pipeline turn plain requests into structured records and tasks.',
    outcome:
      'JOS reached v3.1 with 18 modules including rooms & facility booking, conflict-aware scheduling, trilingual UI, and one-tap Google Workspace sync — running on seeded demo data with a production adapter ready to swap in.',
    contributions: [
      'Architected the 10-wing, role-scoped data and permission model',
      'Built the ask-anything AI command layer on the Claude API',
      'Designed the WhatsApp / SMS / kiosk multi-channel access layer',
      'Implemented conflict-aware room booking and approvals',
      'Built the minutes photo → OCR → AI → tasks automation',
    ],
    highlights: [
      'One ✦ command to do anything, in plain language',
      'Whole UI re-scopes per role — super admin to elderly member',
      'Trilingual (English / தமிழ் / සිංහල) with large-text mode',
      'One-tap Google Drive, Calendar, Sheets & Gmail sync',
    ],
    metrics: [
      { value: '18', label: 'Modules' },
      { value: '10', label: 'Department wings' },
      { value: '3', label: 'Languages' },
    ],
    stack: ['JavaScript SPA', 'PWA', 'Claude API', 'Google Workspace', 'WhatsApp'],
    links: [],
    accent: '#CDEB45',
    visual: 'dashboard',
    featured: true,
  },
  {
    slug: 'whatsapp-ai-assistant',
    title: 'WhatsApp AI Assistant',
    tagline: 'One grounded bot, sold to many businesses — data, not code, scales it.',
    kicker: 'AI Product & Engineering',
    categories: ['AI & Automation'],
    year: '2026',
    status: 'Shipped',
    role: 'Product design & full build',
    timeframe: '2026',
    summary:
      'A multi-tenant WhatsApp FAQ assistant where one codebase answers customer questions for many businesses. Each client is a row in the database plus its own FAQ content — clients 2, 3 and 10 get a new row, not new code. Claude answers strictly from that business\'s data, never guessing.',
    problem:
      'Small businesses want instant WhatsApp answers but can\'t afford bespoke bots, and generic chatbots hallucinate — dangerous when the answer is a price, a policy or an address.',
    approach:
      'I made business_id the entire multi-tenancy model: every FAQ read is scoped by it, so Claude physically cannot see another client\'s data. Answers are grounded in retrieved FAQs with an explicit "don\'t guess" contract, verified by a 20-question grounding suite inside a 79-test harness. It runs end to end with zero credentials for instant demos.',
    outcome:
      'A productised, sell-then-retain offering: demo on Twilio, onboard a business as a database row, convert to a monthly retainer — with grounding guarantees that make it safe to put in front of real customers.',
    contributions: [
      'Designed the multi-tenant, business_id-scoped data model',
      'Built the grounded answering pipeline on Claude',
      'Wrote the 79-test suite incl. a 20-question grounding eval',
      'Built the Twilio webhook flow and browser demo',
      'Packaged it as a repeatable client-onboarding product',
    ],
    highlights: [
      'True multi-tenancy — one codebase, unlimited clients',
      'Grounded answers only; refuses to guess off-book',
      'Zero-credential in-memory demo mode',
      '79 automated tests, including a grounding suite',
    ],
    metrics: [
      { value: 'Multi', label: 'Tenant by design' },
      { value: '79', label: 'Automated tests' },
      { value: '0', label: 'Creds to demo' },
    ],
    stack: ['Python', 'FastAPI', 'Claude', 'Twilio', 'SQLite / Postgres'],
    links: [],
    accent: '#3DD68C',
    visual: 'chat',
    featured: true,
  },
  {
    slug: 'slji-hr-app',
    title: 'SLJI HR Management App',
    tagline: 'A secure member directory & operations app for a member organisation.',
    kicker: 'Full-Stack Product',
    categories: ['Full-Stack', 'Product'],
    year: '2026',
    status: 'Shipped',
    role: 'Product design & full build',
    timeframe: '2025 — 2026',
    summary:
      'A React Native app backed by Supabase for private member profiles, role-based access, worker classification, group management, program attendance, monthly contribution tracking, photos, CSV exports and a one-time Google Sheet migration.',
    problem:
      'Member records lived in a sprawling Google Sheet — no access control, no attendance logic, no contribution history, and no safe way for coordinators to update data on the move.',
    approach:
      'I mapped the sheet into a proper schema with Supabase Row-Level Security and three roles (super_admin, coordinator, viewer). Attendance handles monthly, weekly and custom programs with informed misses and consecutive-miss follow-up flags; contributions run in monthly cycles with paid/pending lists and per-member history charts.',
    outcome:
      'A secure, role-aware mobile app with super-admin reports, CSV exports and a scripted one-time migration off the legacy sheet — RLS policies and storage rules included.',
    contributions: [
      'Designed the schema, RLS policies and storage bucket rules',
      'Built the role-aware directory, forms and attendance engine',
      'Implemented monthly contribution cycles and history charts',
      'Wrote the CSV migration off the legacy Google Sheet',
      'Built super-admin reports and CSV export edge functions',
    ],
    highlights: [
      'Three-tier role-based access with Supabase RLS',
      'Attendance with informed misses & follow-up flags',
      'Monthly contribution cycles and member history charts',
      'One-time Google Sheet migration + CSV exports',
    ],
    metrics: [
      { value: '3', label: 'Access roles' },
      { value: 'RLS', label: 'Row-level secured' },
      { value: 'Mobile', label: 'iOS & Android' },
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'PostgreSQL', 'RLS'],
    links: [],
    accent: '#CDEB45',
    visual: 'directory',
    featured: true,
  },
  {
    slug: 'slji-inventory-system',
    title: 'SLJI Inventory System',
    tagline: 'A rugged, offline-first Windows app for equipment lending.',
    kicker: 'Desktop Product',
    categories: ['Full-Stack'],
    year: '2025',
    status: 'Shipped',
    role: 'Design, build & packaging',
    timeframe: '2025',
    summary:
      'A native offline Windows desktop application that tracks handicap-equipment inventory, borrower contacts, loans and returns, due reminders, donations, reports and database backups — running entirely without an internet connection.',
    problem:
      'A community equipment-lending service needed reliable tracking, but the venue had no dependable internet and volunteers used older, low-spec Windows machines. A cloud app was a non-starter.',
    approach:
      'I built a native Python desktop app on a local SQLite database, deliberately targeting 32-bit Python 3.8 for maximum compatibility with old hardware. A one-double-click pipeline finds a working Python, installs dependencies, runs PyInstaller and compiles a per-user Inno Setup installer — no admin rights required.',
    outcome:
      'A dependable, self-contained tool with loans, returns, due reminders, donations, reports and one-click database backups — installable on any Windows machine by non-technical staff.',
    contributions: [
      'Designed the offline SQLite data model and UI',
      'Built loans, returns, reminders, donations and reporting',
      'Implemented one-click database backup & restore',
      'Engineered the 32-bit build + Inno Setup installer pipeline',
    ],
    highlights: [
      'Fully offline — no internet, no accounts',
      'One double-click build to a signed installer',
      '32-bit target for old, low-spec hardware',
      'Due reminders, donations, reports & backups',
    ],
    metrics: [
      { value: 'Offline', label: 'First & always' },
      { value: 'SQLite', label: 'Local database' },
      { value: '1-click', label: 'Installer build' },
    ],
    stack: ['Python', 'SQLite', 'PyInstaller', 'Inno Setup'],
    links: [],
    accent: '#E7C89B',
    visual: 'desktop',
    featured: false,
  },
  {
    slug: 'masoorat',
    title: 'Masoorat',
    tagline: 'The adhkar app that seeded the Hira product studio.',
    kicker: 'Product & Design',
    categories: ['Product', 'Brand & Design'],
    year: '2025',
    status: 'Released',
    role: 'Design & build',
    timeframe: '2025',
    summary:
      'Masoorat is an Android adhkar app — a signed 1.0 release built to make Al-Ma\'thurat approachable with clean typography and translations. It is the groundwork and product-thinking that grew into Hira\'s Ma\'thurat Global.',
    problem:
      'I wanted to prove that a faith utility could feel genuinely well-designed — legible Arabic, honest translations, and a calm reading experience — before committing to a full brand.',
    approach:
      'I designed and shipped a focused single-purpose app end to end, signed and packaged for release, then used everything I learned about layout, audio and translation authenticity to define the Hira product line.',
    outcome:
      'A shipped, signed Android release that validated the concept and directly informed the design and roadmap of Hira / Ma\'thurat Global.',
    contributions: [
      'Designed the reading and translation experience',
      'Built and shipped the app to a signed release',
      'Established the typography and content approach reused in Hira',
    ],
    highlights: [
      'Signed 1.0 Android release',
      'Editorial, legible Arabic + translation layout',
      'Direct predecessor to Ma\'thurat Global',
    ],
    metrics: [
      { value: 'v1.0', label: 'Signed release' },
      { value: 'Android', label: 'Play-ready AAB' },
    ],
    stack: ['React Native', 'Expo', 'Supabase'],
    links: [],
    accent: '#3DD68C',
    visual: 'app',
    cover: '/images/cases/masoorat/banner.jpg',
    coverPortrait: true,
    coverWide: true,
    gallery: [
      '/images/cases/masoorat/1.jpg',
      '/images/cases/masoorat/2.jpg',
      '/images/cases/masoorat/3.jpg',
      '/images/cases/masoorat/4.jpg',
      '/images/cases/masoorat/tablet-home.jpg',
    ],
    featured: false,
  },
  {
    slug: 'al-mathurat-premium-book',
    title: 'Al-Ma\'thurat — Premium Editions',
    tagline: 'A pocket devotional, redrawn as a premium object.',
    kicker: 'Editorial & Print Design',
    categories: ['Brand & Design'],
    year: '2024',
    status: 'Released',
    role: 'Layout & book design',
    timeframe: '2024 — 2025',
    summary:
      'A set of premium print and digital editions of Al-Ma\'thurat — pocket and B6 formats with refreshed covers, considered typography and a digital PDF edition — designed so a daily devotional feels like something worth keeping.',
    problem:
      'Most printed adhkar booklets are cramped and utilitarian. The text deserved typographic care, comfortable margins and covers that felt intentional.',
    approach:
      'I set the Arabic and translation type carefully across multiple trim sizes, designed front and back covers, and produced print-ready and digital PDF masters for premium pocket and B6 editions.',
    outcome:
      'A cohesive family of premium editions — pocket, B6 and a digital version — ready for print, sharing the design DNA that runs through the Masoorat app and Hira.',
    contributions: [
      'Designed multi-format book layouts and typography',
      'Created updated front & back cover artwork',
      'Produced print-ready and digital PDF masters',
    ],
    highlights: [
      'Pocket, B6 and digital editions',
      'Editorial Arabic + translation typesetting',
      'Print-ready premium covers',
    ],
    metrics: [
      { value: '3', label: 'Editions' },
      { value: 'Print', label: '+ digital masters' },
    ],
    stack: ['Adobe InDesign', 'Illustrator', 'Typography', 'Print'],
    links: [],
    accent: '#E7C89B',
    visual: 'book',
    cover: '/images/cases/al-mathurat-premium-book/front.jpg',
    gallery: [
      '/images/cases/al-mathurat-premium-book/front.jpg',
      '/images/cases/al-mathurat-premium-book/back.jpg',
    ],
    featured: false,
  },
  {
    slug: 'nmc-2026',
    title: 'NMC 2026 — Event Brand System',
    tagline: 'A full identity for a national conference of thousands.',
    kicker: 'Brand & Creative Direction',
    categories: ['Brand & Design'],
    year: '2026',
    status: 'Released',
    role: 'Creative direction & design',
    timeframe: '2025 — 2026',
    summary:
      'The complete brand system for the 72nd National Members\' Conference (NMC 2026): logo and icon suite, delegate ID cards, event collateral, a magazine animation, printed information notes and the preamble — a coherent identity applied across print, digital and wearable touchpoints.',
    problem:
      'A large national conference needed one identity that could scale from a tiny lapel badge to a magazine spread, stay legible in print, and feel ceremonial without being stiff.',
    approach:
      'I built a flexible logo and icon system, then applied it consistently across delegate ID cards, bag design, print collateral, verse layouts and an animated magazine — designing the whole ecosystem, not just a mark.',
    outcome:
      'A unified, recognisable event brand deployed across every conference touchpoint, from IDs and signage to the printed preamble and social covers.',
    contributions: [
      'Designed the primary logo, icon and motto lockups',
      'Created delegate ID card systems and event collateral',
      'Produced print information notes, preamble and covers',
      'Directed a magazine animation for the event',
    ],
    highlights: [
      'Scalable logo + icon suite',
      'Delegate ID card & badge systems',
      'Print collateral, preamble & social covers',
      'Animated event magazine',
    ],
    metrics: [
      { value: '72nd', label: 'National conference' },
      { value: 'Full', label: 'Brand ecosystem' },
    ],
    stack: ['Illustrator', 'Photoshop', 'After Effects', 'InDesign'],
    links: [],
    accent: '#CDEB45',
    visual: 'brand',
    cover: '/images/cases/nmc-2026/bag.jpg',
    gallery: [
      '/images/cases/nmc-2026/logo.png',
      '/images/cases/nmc-2026/icon.png',
      '/images/cases/nmc-2026/bag.jpg',
      '/images/cases/nmc-2026/id-template.jpg',
    ],
    featured: false,
  },
]

export function getAllCaseStudies() {
  return caseStudies
}

export function getFeaturedCaseStudies() {
  return caseStudies.filter((c) => c.featured)
}

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug) ?? null
}

export function getFlagship() {
  return caseStudies.find((c) => c.flagship) ?? caseStudies[0]
}

export const caseCategories: CaseCategory[] = [
  'AI & Automation',
  'Product',
  'Full-Stack',
  'Brand & Design',
]
