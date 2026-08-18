export type CaseCategory =
  | 'Brand & Design'
  | 'Product & UI'
  | 'Systems & Automation'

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
  status: 'Live' | 'In progress' | 'Shipped' | 'Released' | 'Delivered'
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
  /** caption printed on the mockup, where the archetype shows one */
  visualCaption?: string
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

/**
 * Only work that can actually be shown. The flagship shipped product leads,
 * with the supporting systems and the side project underneath. Organisational
 * work that cannot be published lives in the CV on /about, not here — a case
 * study with nothing to look at is not a case study.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'mathurat-global',
    title: 'Ma\'thurat',
    tagline:
      'A daily companion app, designed and shipped — localized into 8 languages, in daily use internationally.',
    kicker: 'Designer & Builder',
    categories: ['Product & UI', 'Brand & Design'],
    year: '2026',
    status: 'Live',
    role: 'Product design & full build',
    timeframe: '2025 — Present',
    summary:
      'Ma\'thurat is a free morning and evening companion app with verified translations in eight languages — including Tamil and Sinhala — a hands-free Flow Mode, mood-based selections, streaks and gentle reminders. I owned the full arc: concept, UX, visual design, content structure, localization and release.',
    problem:
      'The existing apps in this category are cluttered, ad-heavy and English- or Arabic-only, which leaves millions of Tamil and Sinhala speakers without a calm, trustworthy daily companion. Almost none of them are designed with any care — they are utilities where they should be objects people keep.',
    approach:
      'I treated it as a content-design problem first and an interface problem second. The text had to be structured before it could be laid out: eight parallel translations, each verified, each with its own line-length and legibility behaviour, all sharing one reading layout. Then a distraction-free reader with legible Arabic, a hands-free Flow Mode that auto-plays and keeps the screen awake, and a "how are you feeling?" layer that surfaces the right passage for the moment. Built end to end in React Native / Expo and shipped as a signed Android release with a full store listing.',
    outcome:
      'A shipped, signed 1.0 in daily use internationally. Free, with no ads. It is the clearest single piece of evidence for what I do: the content and the container designed by the same person.',
    contributions: [
      'Designed the full product UX and reading experience',
      'Structured and verified content across 8 languages',
      'Built the app end to end in React Native / Expo',
      'Built Flow Mode (hands-free audio) and the mood-based layer',
      'Shipped the signed release and store listing',
    ],
    highlights: [
      'Localized into 8 languages, including Tamil and Sinhala',
      'One reading layout that holds eight parallel scripts',
      'Flow Mode — hands-free, screen-awake playback',
      'Free, no ads — in daily use internationally',
    ],
    metrics: [
      { value: '8', label: 'Languages' },
      { value: 'v1.0', label: 'Signed release' },
      { value: 'Free', label: 'No ads, ever' },
    ],
    stack: ['Product Design', 'Figma', 'React Native', 'Expo', 'Localization'],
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
    featured: true,
    flagship: true,
  },
  {
    slug: 'internal-tools',
    title: 'Internal Tools & Automation',
    tagline:
      'Small systems built to fix a process rather than decorate it — so the design work has room.',
    kicker: 'Systems & Automation',
    categories: ['Systems & Automation'],
    year: '2025 — 2026',
    status: 'Shipped',
    role: 'Design & build',
    timeframe: '2025 — 2026',
    summary:
      'Not headline acts — evidence of range. When a recurring process is eating the week, I build the thing that removes it: form-and-script automation for repeating admin, a role-scoped member directory app, an offline equipment-lending tool, and a grounded WhatsApp assistant that answers strictly from a business\'s own FAQ content.',
    problem:
      'Design work gets squeezed out by recurring operational load — the same forms, the same records, the same questions answered by hand every week. That load is a design problem too; it is just not a visual one.',
    approach:
      'I automate my own workload to make room for the design work. Recurring branch workflows run on Google Forms and Apps Script. Member records moved off a sprawling spreadsheet into a role-scoped mobile app with row-level security and three access tiers. An equipment-lending service that had no dependable internet got a native offline desktop tool on a local database, packaged so non-technical staff could install it themselves. A multi-tenant WhatsApp assistant answers from retrieved FAQ content only, with an explicit refusal contract so it cannot invent a price or a policy.',
    outcome:
      'Recurring workflows off my desk, records that hold, and a demonstrated habit of fixing the process instead of absorbing it. AI does the template and production work; my hands do anything that carries the brand.',
    contributions: [
      'Automated recurring branch workflows with Google Forms and Apps Script',
      'Designed and built a role-scoped member directory app with row-level security',
      'Built an offline equipment-lending desktop tool and its installer',
      'Built a grounded, multi-tenant WhatsApp FAQ assistant',
    ],
    highlights: [
      'Automation that buys back time for design work',
      'Three access tiers, enforced at the database',
      'Offline-first where the venue had no reliable internet',
      'Grounded answers only — the assistant refuses to guess',
    ],
    metrics: [
      { value: '4', label: 'Internal systems' },
      { value: 'Offline', label: 'Where the site demanded it' },
      { value: 'Grounded', label: 'No invented answers' },
    ],
    stack: ['Google Apps Script', 'React Native', 'Supabase', 'Python', 'Claude API'],
    links: [],
    accent: '#CDEB45',
    visual: 'dashboard',
    featured: false,
  },
  {
    slug: 'hira',
    title: 'Hira',
    tagline: 'An independent brand project, run part-time.',
    kicker: 'Independent project',
    categories: ['Brand & Design'],
    year: '2026',
    status: 'Live',
    role: 'Identity & product design',
    timeframe: '2026 — Present',
    summary:
      'A small, deliberate lifestyle brand project — identity, product design and first releases. It is a side project, kept in proportion: Ma\'thurat came out of it, and that app is the part worth looking at.',
    problem:
      'A place to keep the work that does not belong to a client — a mark, a palette and a voice of my own to design against.',
    approach:
      'Brand first: a fingerprint-and-roots mark, a restrained nature-driven palette, editorial typography, and a rule of small deliberate releases over launches.',
    outcome:
      'An identity system and a marketing site, with one shipped product to its name.',
    contributions: [
      'Designed the fingerprint-and-roots mark and identity system',
      'Set the visual language — palette, typography and voice',
      'Built the marketing site',
    ],
    highlights: [
      'A distinctive brand mark and identity system',
      'Small, deliberate releases over launches',
      'One shipped product: Ma\'thurat',
    ],
    metrics: [
      { value: 'Part-time', label: 'Side project' },
      { value: '1', label: 'Product shipped' },
    ],
    stack: ['Brand Identity', 'Figma', 'Web'],
    links: [
      { label: 'Visit hiracircle.com', href: 'https://hiracircle.com', external: true },
      { label: 'See Ma\'thurat', href: '/case-studies/mathurat-global' },
    ],
    accent: '#3DD68C',
    visual: 'brand',
    cover: '/images/cases/hira/brand-cover.jpg',
    coverWide: true,
    gallery: [
      '/images/cases/hira/brand-mark.jpg',
      '/images/cases/hira/brand-lockup.jpg',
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

/** Look a case study up by slug, for the hand-picked homepage sections. */
export function getCaseStudies(...slugs: string[]) {
  return slugs
    .map((slug) => caseStudies.find((c) => c.slug === slug))
    .filter((c): c is CaseStudy => Boolean(c))
}

export const caseCategories: CaseCategory[] = [
  'Brand & Design',
  'Product & UI',
  'Systems & Automation',
]
