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

export const profile = {
  name: 'Zaid Azmy',
  role: 'AI Consultant & Growth Strategist',
  tagline: 'I help businesses grow with AI.',
  location: 'Mawanella, Sri Lanka',
  email: 'zaidmazmy@gmail.com',
  phone: '+94760448858',
  linkedin: 'https://www.linkedin.com/in/zaidazmy',
  twitter: 'https://twitter.com/1zaidazmy',
  youtube: 'https://www.youtube.com/channel/UCPySIxxO20ZIUSqRuWo_L_w',
  available: true,
  intro:
    'AI consultant, growth strategist and founder of Hira. For eleven years I have turned complex ideas into clear, compelling products and brands — and today I fold AI into every workflow to ship faster, smarter and with less friction.',
  bio: [
    'I sit at an unusual intersection: I think in systems, work across design and strategy at the same time, and integrate AI tools into every workflow to deliver faster and smarter. Over eleven years — six of them professional — I have built brand identities, UI/UX systems, content strategies and marketing campaigns for international agencies, institutions and startups.',
    'More recently I have led AI-adoption initiatives at a COO/CMO level: automating operational and marketing workflows, architecting operational infrastructure, and aligning creative, marketing and operations teams toward one goal. Alongside consulting, I build — shipping full-stack apps, grounded AI assistants and product studios of my own.',
    'My current focus is Hira, a lifestyle brand building calm, beautiful tools for daily faith, starting with the Ma\'thurat Global app. If your organisation needs someone who can own the vision from concept to execution — and make AI actually pay off — let\'s talk.',
  ],
}

export const stats = [
  { value: '11+', label: 'Years creating', sub: '6 professional' },
  { value: '8+', label: 'Products & systems', sub: 'shipped & building' },
  { value: 'CMO/COO', label: 'Level leadership', sub: 'AI adoption led' },
  { value: '3', label: 'Languages', sub: 'EN · TA · SI' },
]

export interface ServiceItem {
  title: string
  blurb: string
  deliverables: string[]
  icon: string // lucide icon name
}

export const services: ServiceItem[] = [
  {
    title: 'AI Workflow & Automation',
    blurb:
      'I audit how your team actually works, then automate the repetitive, high-friction workflows — marketing, ops and admin — so people spend their time on the work that matters.',
    deliverables: [
      'Workflow & automation audit',
      'Custom AI + no-code automations',
      'Grounded LLM assistants (Claude)',
      'Team enablement & SOPs',
    ],
    icon: 'Workflow',
  },
  {
    title: 'AI Product & MVP Build',
    blurb:
      'From idea to shipped product. I design and build full-stack web, mobile and desktop apps with AI baked in — the kind that get to real users, not slide decks.',
    deliverables: [
      'Product strategy & UX',
      'Full-stack build (web / mobile / desktop)',
      'Grounded AI features & evals',
      'Launch, analytics & iteration',
    ],
    icon: 'Rocket',
  },
  {
    title: 'Brand Strategy & Identity',
    blurb:
      'Eleven years of brand and creative direction. Identity systems, UI/UX and a voice that actually moves people — built to scale across every touchpoint.',
    deliverables: [
      'Brand identity & guidelines',
      'UI/UX systems in Figma',
      'Creative direction',
      'Content & messaging strategy',
    ],
    icon: 'Palette',
  },
  {
    title: 'Growth & Marketing Strategy',
    blurb:
      'High-impact proposals, content calendars and campaigns backed by real market research and business-process modelling — strategy that connects to execution.',
    deliverables: [
      'Market research & analysis',
      'Growth & content strategy',
      'Campaign execution',
      'Business process models',
    ],
    icon: 'TrendingUp',
  },
]

export const capabilities = [
  'AI Workflows',
  'Automation',
  'Claude / LLM Integration',
  'Brand Identity',
  'UI/UX · Figma',
  'Next.js & React',
  'React Native',
  'Supabase',
  'Python',
  'Content Strategy',
  'Creative Direction',
  'Growth Marketing',
]

export interface ExperienceItem {
  role: string
  org: string
  period: string
  summary: string
  current?: boolean
}

export const experience: ExperienceItem[] = [
  {
    role: 'Founder',
    org: 'Hira',
    period: '2026 — Present',
    summary:
      'Building Hira, a nature-driven lifestyle brand of calm digital tools for daily faith. End-to-end brand strategy, product design and engineering — small, deliberate drops over hype.',
    current: true,
  },
  {
    role: 'Chief Operating Officer',
    org: 'ESafe Solutions',
    period: '2026',
    summary:
      'Led the company\'s AI-adoption initiative — automating operational and marketing workflows — and architected its operational infrastructure: HR protocols, contracts, compliance and project-management frameworks.',
  },
  {
    role: 'Chief Marketing Officer',
    org: 'ESafe Solutions',
    period: '2025',
    summary:
      'Set marketing direction with high-impact proposals, content calendars and brand strategies; led a creative team of three across design, UX and video; ran market research and business-process modelling to optimise client growth.',
  },
  {
    role: 'Digital Marketing Executive',
    org: 'IIMT Campus',
    period: '2025',
    summary:
      'Built and executed digital marketing strategies to grow brand visibility, managed social platforms, and produced video content aligned to institutional branding.',
  },
  {
    role: 'Creative Designer',
    org: 'Design 24',
    period: '2024 — 2025',
    summary:
      'Developed brand identities in Illustrator, designed UI/UX in Figma, produced social graphics, and edited promotional video in Premiere Pro and After Effects.',
  },
  {
    role: 'Graphic Designer',
    org: 'Self-employed',
    period: '2015 — 2024',
    summary:
      'Nine years building brand identities, print and publication layouts for diverse clients across Sri Lanka and internationally — the foundation for everything since.',
  },
]

export const nav = [
  { href: '/case-studies', label: 'Work' },
  { href: '/#hira', label: 'Hira' },
  { href: '/research', label: 'Research' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
]

export const hira = {
  name: 'Hira',
  url: 'https://hiracircle.com',
  slogan: 'Faith, beautifully kept.',
  product: 'Ma\'thurat Global',
  description:
    'My startup — a nature-driven lifestyle brand building calm, beautiful tools for daily faith. First up: Ma\'thurat Global, a free morning & evening adhkar app with authentic translations in eight languages, streaks and hands-free audio.',
}
