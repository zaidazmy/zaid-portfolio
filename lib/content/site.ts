/**
 * Canonical origin, used for metadata, citations and the static report.
 * Point NEXT_PUBLIC_SITE_URL at a custom domain once one is live; the default
 * is the current production deployment. Only https values are honoured, so a
 * localhost value in .env.local can't leak into production metadata.
 */
const envSiteUrl = process.env.NEXT_PUBLIC_SITE_URL
export const siteUrl =
  envSiteUrl && envSiteUrl.startsWith('https://')
    ? envSiteUrl.replace(/\/+$/, '')
    : 'https://zaid-portfolio-gby6.vercel.app'

/**
 * Positioning rule for everything on this site: every claim must survive an
 * interview question. Evidence, not years. Function and scale, not the names
 * of the organisations involved.
 */
export const profile = {
  name: 'Zaid Azmy',
  role: 'Designer — Brand, UI & Learning Materials',
  tagline:
    'I design the things organizations use to teach, explain, and represent themselves.',
  location: 'Mawanella, Sri Lanka',
  email: 'zaidmazmy@gmail.com',
  phone: '+94760448858',
  linkedin: 'https://www.linkedin.com/in/zaidazmy',
  twitter: 'https://twitter.com/1zaidazmy',
  youtube: 'https://www.youtube.com/channel/UCPySIxxO20ZIUSqRuWo_L_w',
  available: true,
  /** the three proofs that carry the headline */
  proofLine: [
    'Shipped a product localized into 8 languages',
    'Design lead for national-scale events',
    'AI-accelerated workflow',
  ],
  availability: {
    roles: 'Open to roles from March 2027',
    freelance: 'Open to freelance now',
    lanes: 'UI / product design · instructional design · brand design',
    where: 'Colombo or fully remote',
  },
  intro:
    'I design the things organizations use to teach, explain, and represent themselves — brand systems, learning materials, and interfaces. Designing since 2015, working professionally since 2024.',
  bio: [
    'I design the things organizations use to teach, explain, and represent themselves — brand systems, learning materials, and interfaces.',
    'I\'ve been designing since 2015 and working professionally since 2024 — agency training first, then in-house marketing, then organizational work at national scale. The piece I\'m proudest of is a mobile companion app I designed and shipped, localized into 8 languages and in daily use internationally. Most recently I led design for a national annual conference — identity, print collateral, environmental graphics, and video.',
    'What I do that most designers don\'t: I build the content as well as the container. In my current role I develop curriculum for a youth education programme — structure, sequence, materials — and then design those materials myself. I\'ve managed a 5-day residential training programme end to end, and I build small internal systems (Google Apps Script, automation) when a process needs fixing rather than decorating.',
    'I work with an AI-accelerated workflow — AI for template and production work, my own hands for anything that carries the brand. Currently completing IBM\'s Generative AI Engineering certification.',
    'I lead design and communications at a national non-profit, on contract to February 2027. From March 2027 I\'m open to UI/product design, instructional design, or brand design roles — Colombo or fully remote.',
    'English and Tamil; working Sinhala.',
  ],
}

/**
 * Four facts, each of which can be evidenced on request. No year counts, no
 * seniority claims — those are the two things a recruiter checks first.
 */
export const stats = [
  { value: '8', label: 'Languages shipped', sub: 'one app, live internationally' },
  { value: 'National', label: 'Conference design lead', sub: 'identity → print → space → video' },
  { value: '5-day', label: 'Residential programme', sub: 'managed end to end' },
  { value: '2015', label: 'Designing since', sub: 'professional since 2024' },
]

export interface ServiceItem {
  title: string
  blurb: string
  deliverables: string[]
  timeline: string
  icon: string // lucide icon name
}

/**
 * Freelance packages, not a consultancy. Fixed price, fixed dates, never
 * hourly — three bounded objects an institution can say yes to in one meeting.
 */
export const services: ServiceItem[] = [
  {
    title: 'Learning-material system',
    blurb:
      'For an institution that teaches something and has no consistent way to hand it over. I take the subject, find its structure, and build the system your teachers actually use — then design one finished unit so the rest has a model to follow.',
    deliverables: [
      'Curriculum structure & sequence',
      'Reusable material templates',
      'One finished sample unit',
      'Handover guide for your team',
    ],
    timeline: '4 weeks',
    icon: 'GraduationCap',
  },
  {
    title: 'Identity refresh',
    blurb:
      'For an organization whose materials no longer look like they came from the same place. One mark, one palette, one type system, and the application kit that keeps it consistent after I leave.',
    deliverables: [
      'Logo & mark',
      'Colour and type system',
      'Application kit (print + social)',
      'Usage guidelines',
    ],
    timeline: '3 weeks',
    icon: 'Palette',
  },
  {
    title: 'Document design',
    blurb:
      'For the handbook, prospectus or annual report that has to represent you for the next three years. Editorial layout, typography and print-ready masters — designed to be read, not just filed.',
    deliverables: [
      'Editorial layout & typography',
      'Cover and section artwork',
      'Print-ready + digital masters',
      'Editable template for updates',
    ],
    timeline: '4 weeks',
    icon: 'BookOpen',
  },
]

/** Search-visible skills, in the order a recruiter scans them. */
export const capabilities = [
  'UI Design',
  'Brand Identity',
  'Instructional Design',
  'Curriculum Development',
  'Figma',
  'UX Design',
  'Design Systems',
  'Visual Design',
  'Wireframing',
  'Prototyping',
  'User Research',
  'Localization',
  'Adobe Illustrator',
  'Adobe Photoshop',
  'Premiere Pro',
  'After Effects',
  'Google Apps Script',
  'AI-Assisted Design Workflows',
]

export interface ExperienceItem {
  role: string
  org: string
  period: string
  summary: string
  current?: boolean
  aside?: boolean
}

export const experience: ExperienceItem[] = [
  {
    role: 'Design & Communications Lead',
    org: 'National community development organization',
    period: 'Aug 2026 — Present',
    summary:
      'Own all design output for the branch — event identities, campaign collateral, social graphics and short-form video — across a continuous programme calendar. Selected for national-level projects, including design lead for the national annual conference. Develop curriculum structure and learning materials for a youth education programme (grades 6–9), and run branch operations and communications day to day, with recurring workflows automated so the breadth stays holdable.',
    current: true,
  },
  {
    role: 'Founder & Designer',
    org: 'Hira — independent brand project',
    period: 'Jun 2026 — Present',
    summary:
      'A small, deliberate lifestyle brand project — identity, product design, first releases.',
    aside: true,
  },
  {
    role: 'Marketing & Operations Lead',
    org: 'ESafe Solutions',
    period: 'Sep 2025 — Apr 2026',
    summary:
      'Built the marketing direction — proposals, content calendars and brand strategy for multiple clients — and led a 3-person creative team across graphic design, UX and video. Drove the company\'s AI adoption, automating operational and marketing workflows, and architected operational infrastructure: HR protocols, contracts, compliance and PM frameworks.',
  },
  {
    role: 'Digital Marketing Executive (part-time)',
    org: 'IIMT Campus',
    period: 'Mar — Nov 2025',
    summary:
      'Built and executed digital marketing strategies to grow brand visibility, managed social platforms, and produced video content aligned to institutional branding.',
  },
  {
    role: 'Creative Designer',
    org: 'Design 24',
    period: '2024 — 2025',
    summary:
      'Developed brand identities in Illustrator, designed UI/UX in Figma, produced social graphics, and edited promotional video in Premiere Pro and After Effects. The professional training ground for everything since.',
  },
  {
    role: 'Course Coordinator & Trainer (Instructional Design)',
    org: 'Skills Master Studios',
    period: '2023 — 2024',
    summary:
      'Designed and delivered skills-development programmes — curriculum, materials, and one-on-one coaching — including wellbeing and values education programmes.',
  },
  {
    role: 'Graphic Designer',
    org: 'Self-employed',
    period: '2015 — 2024',
    summary:
      'Freelance and community design work alongside studies — identities, publications and campaign materials for clients across Sri Lanka and abroad.',
  },
]

export const nav = [
  { href: '/case-studies', label: 'Work' },
  { href: '/portfolio', label: 'Design' },
  { href: '/research', label: 'Research' },
  { href: '/services', label: 'Freelance' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
]

/**
 * Curated lead-lane evidence for the homepage — six UI/UX pieces, in order.
 * Hard-coded so the homepage never depends on Supabase sort order.
 */
export const featuredDesignSlugs = [
  'ayla-cafe-ux-home',
  'metatax-digital-bc-ux',
  'tidy-ui',
  'real-alliance-rentals-ux',
  'coachella-ux-home',
  'paliyans-ui',
]

/** An independent side project, kept in proportion. */
export const hira = {
  name: 'Hira',
  url: 'https://hiracircle.com',
  slogan: 'Faith, beautifully kept.',
  product: 'Ma\'thurat',
  description:
    'A small, deliberate lifestyle brand project I run part-time — identity, product design and first releases. Ma\'thurat came out of it.',
}
