export type CaseCategory =
  | 'Learning Design'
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
 * Ordered deliberately. The flagship shipped product leads, the two pieces of
 * learning- and event-design evidence follow, and the smaller supporting work
 * sits underneath. Organisation names are kept neutral by design — the work,
 * its function and its scale are the claims; the names come out in interview.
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
    slug: 'national-conference',
    title: 'National Annual Conference',
    tagline:
      'One identity carried across print, a physical venue and video — at national scale.',
    kicker: 'Design Lead',
    categories: ['Brand & Design'],
    year: '2026',
    status: 'Delivered',
    role: 'Design lead — identity, print, environment, video',
    timeframe: '2026',
    summary:
      'I led design for the annual national conference of a national community development organization: the event identity, the print collateral, the environmental graphics that dressed the venue, and the video. A one-time national assignment, selected from outside the branch I normally work in.',
    problem:
      'A national annual conference has to read as one event across surfaces that behave nothing like each other — a programme booklet held at arm\'s length, a stage backdrop read from thirty metres, a video watched on a phone. Handled piecemeal, each surface drifts, and the event stops looking like one thing.',
    approach:
      'I built the identity as a system rather than a logo — a mark, a type hierarchy and a colour discipline defined once, then specified separately for each surface with its own scale and contrast rules. Print collateral and signage were drawn from the same kit, so the booklet, the banners and the stage graphics were recognisably the same event at three very different reading distances. The video used the same type system in motion.',
    outcome:
      'A conference that held one visual identity from the printed programme to the stage to the closing video — delivered on a fixed date that could not move.',
    contributions: [
      'Designed the event identity and its application system',
      'Designed the print collateral — programme, passes, campaign material',
      'Designed the environmental graphics dressing the venue',
      'Directed and produced the event video',
      'Held the system consistent across every surface and supplier',
    ],
    highlights: [
      'One identity system, four very different media',
      'Environmental graphics specified for long-distance reading',
      'Print, signage and video drawn from a single kit',
      'A national-scale project, delivered to a fixed date',
    ],
    metrics: [
      { value: 'National', label: 'Scale' },
      { value: '4', label: 'Media directed' },
      { value: 'Lead', label: 'Design role' },
    ],
    stack: ['Brand Identity', 'Illustrator', 'InDesign', 'Environmental Graphics', 'Premiere Pro'],
    links: [],
    accent: '#CDEB45',
    visual: 'brand',
    featured: true,
  },
  {
    slug: 'learning-materials',
    title: 'Curriculum & Learning Materials',
    tagline:
      'Structure, sequence and materials for a grades 6–9 programme — the content and the container.',
    kicker: 'Instructional & Material Design',
    categories: ['Learning Design'],
    year: '2026',
    status: 'In progress',
    role: 'Curriculum structure, material design & delivery',
    timeframe: '2023 — Present',
    summary:
      'I develop the curriculum for a youth education programme covering grades 6–9 — what gets taught, in what order, and what a teacher physically hands to a student — and then design those materials myself. It is the work I have circled for a decade under other names, and the lane this site is pointed at.',
    problem:
      'Most educational material in this space fails at the structure, not the surface. The sequence is inherited rather than designed, each teacher rebuilds their own handouts, and nothing is reusable — so quality depends entirely on who happens to be teaching that week.',
    approach:
      'I start where instructional design actually starts: hold the whole domain, find its structure, and decide the order a beginner can walk through it. Then the materials — templates a teacher can fill rather than one-off artefacts, designed so the format itself keeps the sequence intact. Earlier, at Skills Master Studios, I ran the same loop end to end as course coordinator and trainer: designed the programme, made the materials, then taught from them and watched where they broke.',
    outcome:
      'A grades 6–9 structure in active development with materials designed against it; a 5-day residential training programme managed end to end as manager and agenda coordinator; and skills-development and values programmes previously designed and delivered in person.',
    contributions: [
      'Developed the grades 6–9 curriculum structure and sequence',
      'Designed the learning materials against that structure',
      'Built reusable templates so materials stay consistent between teachers',
      'Managed a 5-day residential training programme end to end',
      'Previously designed and taught skills-development and values programmes',
    ],
    highlights: [
      'Structure first, then materials — by the same person',
      'Templates a teacher fills, not artefacts a teacher rebuilds',
      'A 5-day residential programme, managed end to end',
      'Taught from my own materials — and revised them from that',
    ],
    metrics: [
      { value: '6–9', label: 'Grades covered' },
      { value: '5-day', label: 'Residential programme' },
      { value: 'End to end', label: 'Structure → materials → room' },
    ],
    stack: ['Instructional Design', 'Curriculum Development', 'InDesign', 'Figma', 'Training Delivery'],
    links: [],
    accent: '#E7C89B',
    visual: 'book',
    visualCaption: 'Grades 6–9',
    featured: true,
  },
  {
    slug: 'al-mathurat-premium-book',
    title: 'Al-Ma\'thurat — Premium Editions',
    tagline: 'A pocket devotional, redrawn as a premium object.',
    kicker: 'Editorial & Print Design',
    categories: ['Brand & Design', 'Learning Design'],
    year: '2024',
    status: 'Released',
    role: 'Layout & book design',
    timeframe: '2024 — 2025',
    summary:
      'A set of premium print and digital editions — pocket and B6 formats with refreshed covers, considered typography and a digital PDF edition — designed so a daily text feels like something worth keeping.',
    problem:
      'Most printed booklets in this category are cramped and utilitarian. The text deserved typographic care, comfortable margins and covers that felt intentional.',
    approach:
      'I set the Arabic and the translation carefully across multiple trim sizes — the hard part is holding one reading rhythm when the measure changes — then designed front and back covers and produced print-ready and digital masters for each edition.',
    outcome:
      'A cohesive family of editions — pocket, B6 and digital — ready for print, sharing the design DNA that later ran through the app.',
    contributions: [
      'Designed multi-format book layouts and typography',
      'Held one reading rhythm across three trim sizes',
      'Created updated front and back cover artwork',
      'Produced print-ready and digital PDF masters',
    ],
    highlights: [
      'Pocket, B6 and digital editions',
      'Bilingual typesetting across changing measures',
      'Print-ready premium covers',
    ],
    metrics: [
      { value: '3', label: 'Editions' },
      { value: 'Print', label: '+ digital masters' },
    ],
    stack: ['Adobe InDesign', 'Illustrator', 'Typography', 'Print Production'],
    links: [],
    accent: '#E7C89B',
    visual: 'book',
    cover: '/images/cases/al-mathurat-premium-book/front.jpg',
    gallery: [
      '/images/cases/al-mathurat-premium-book/front.jpg',
      '/images/cases/al-mathurat-premium-book/back.jpg',
    ],
    featured: true,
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
  'Learning Design',
  'Brand & Design',
  'Product & UI',
  'Systems & Automation',
]
