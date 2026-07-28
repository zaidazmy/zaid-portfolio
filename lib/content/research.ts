import { siteUrl } from './site'

export type ResearchKind = 'Interactive report' | 'Data analysis' | 'Field note'

export interface ResearchFinding {
  /** the headline number, kept short enough to set large */
  stat: string
  /** what the number is */
  label: string
  /** one or two sentences of context */
  detail: string
}

export interface ResearchSource {
  /** short category shown as an eyebrow */
  tag: string
  /** full citation */
  citation: string
  href?: string
}

export interface ResearchPublication {
  slug: string
  title: string
  subtitle: string
  kind: ResearchKind
  /** ISO date — used for <time> and sorting */
  published: string
  /** human-readable date */
  publishedLabel: string
  /** short line for cards and meta descriptions */
  summary: string
  /** the formal abstract, one paragraph per entry */
  abstract: string[]
  region: string
  readingTime: string
  /** count of underlying data points, shown in the masthead strip */
  scale: { value: string; label: string }[]
  findings: ResearchFinding[]
  method: string[]
  limitations: string[]
  sources: ResearchSource[]
  /** path to the standalone interactive report in /public */
  reportHref: string
  citation: string
  accent: string
  featured: boolean
}

export const researchPublications: ResearchPublication[] = [
  {
    slug: 'sri-lanka-job-market-2026',
    title: 'Sri Lanka Job Market Visualizer',
    subtitle: 'Every published cell of the national employment tables, drawn to scale',
    kind: 'Interactive report',
    published: '2026-07-28',
    publishedLabel: '28 July 2026',
    summary:
      'An interactive treemap of Sri Lanka’s 8.1 million jobs, joined to the ILO’s generative-AI exposure index — with every figure traced to a named official publication.',
    abstract: [
      'Sri Lanka’s headline labour numbers look healthy. Unemployment fell to 3.7 per cent in the first quarter of 2026, the lowest in the published quarterly series, and the economy grew around 5 per cent for a second consecutive year. Read alone, those figures describe a recovery.',
      'This study puts the whole employment structure on one screen instead. It renders every cell the Department of Census and Statistics publishes — ten occupation groups, seventeen industries, nine provinces, twenty-five districts, 317 cross-tabulated figures in total — as a treemap sized by the number of people in each, then layers on median earnings, women’s share, four-year change, and the International Labour Organization’s 2025 index of occupational exposure to generative AI.',
      'What emerges is a labour market whose headline rate is close to meaningless on its own. Half the working-age population is outside the labour force; two thirds of jobs are informal; unemployment rises with education rather than falling; and the country ranks 96th of 142 on structural AI exposure — not because it is resilient, but because so little of its work is the high-productivity, screen-based kind that current AI can touch.',
    ],
    region: 'Sri Lanka',
    readingTime: '18 min read · interactive',
    scale: [
      { value: '8.1M', label: 'jobs mapped' },
      { value: '317', label: 'published cells' },
      { value: '422', label: 'ILO occupation scores' },
      { value: '142', label: 'countries compared' },
    ],
    findings: [
      {
        stat: '15×',
        label: 'The education inversion',
        detail:
          'Unemployment among people schooled to Grade 5 or below was 0.5 per cent in 2024. Among those with GCE A/L or above it was 7.8 per cent. Nearly half of all unemployed Sri Lankans hold A/L or better — and for women with A/L or above the rate reached 9.7 per cent in 2026 Q1.',
      },
      {
        stat: '6.3M',
        label: 'Women outside the labour force',
        detail:
          'Participation is 49.2 per cent overall but 32.5 per cent for women, and 72.2 per cent of the economically inactive population is female. The recovery in female participation from its 2024 trough — not the unemployment rate — is the number worth watching.',
      },
      {
        stat: '66.5%',
        label: 'Of all jobs are informal',
        detail:
          'Some 5.29 million of 7.95 million jobs carry no contract, no social-security contribution and no severance entitlement. 704,284 of those people work inside formal-sector firms on informal terms.',
      },
      {
        stat: 'Rs 30,000',
        label: 'Minimum wage meets the median',
        detail:
          'The statutory floor from January 2026 is exactly equal to the 2024 median monthly earnings of elementary occupations — the largest occupation group in the country, one job in four.',
      },
      {
        stat: '96 / 142',
        label: 'Structural AI exposure rank',
        detail:
          'Weighting the ILO’s occupational exposure scores by each country’s own employment structure places Sri Lanka at 0.231, well below Singapore’s 0.339. The shield is the shape of the economy, and the declared growth path — digital services and business-process outsourcing — leads straight into the exposed quadrant.',
      },
      {
        stat: '314,786',
        label: 'Departures for work abroad, 2024',
        detail:
          'The highest annual figure since the series began in 1986 — roughly one departure for every twenty-five people employed at home. Three quarters were classified as skilled, and remittances hit a record USD 8.08 billion in 2025.',
      },
    ],
    method: [
      'Figures were extracted directly from the source publications — the Labour Force Survey annual report and quarterly bulletin PDFs, the ILO working paper appendix, and the ILOSTAT SDMX API — rather than from secondary summaries.',
      'Every cell of the three cross-tabulations was reconciled in both directions: each province row against its published provincial total, and each occupation or industry column against its published national total. All 317 cells agree to within three people, the residual being rounding in the published tables themselves.',
      'The cross-country exposure index is a calculation, not a published statistic. It weights the ILO’s ISCO major-group exposure scores by each country’s most recent annual ISCO-08 employment in ILOSTAT, applying an identical method to all 142 countries that report it.',
      'Colour ramps were validated for colour-vision-deficiency separation and surface contrast before use, and every value is available as text in the table views, so no reading depends on colour alone.',
    ],
    limitations: [
      'Sri Lanka publishes occupation only at the single-digit ISCO-08 level. There is no equivalent of the hundreds of named US occupations, and none has been invented here — the density in the treemap comes from the geographic cross-tabulations, which are published.',
      'There is no demand-side data. Sri Lanka publishes no vacancy or job-postings series, so there is no occupational outlook or growth projection anywhere in this study.',
      'The AI exposure scores measure potential exposure — what current models could do with an occupation’s tasks — not adoption, displacement or job loss. The ILO is explicit that they represent an upper threshold.',
      'The Labour Force Survey is a sample survey excluding the institutional population, and the Department flags high coefficients of variation on several cells. Those flags are reproduced in the report rather than smoothed away.',
    ],
    sources: [
      {
        tag: 'Employment, wages, unemployment',
        citation:
          'Department of Census and Statistics, Sri Lanka Labour Force Survey Annual Report 2024 — Tables 4.5–4.9, 6, 7, 9–15, 18–20.',
        href: 'https://www.statistics.gov.lk/Resource/en/LabourForce/Annual_Reports/LFS2024.pdf',
      },
      {
        tag: 'Latest quarter',
        citation:
          'Department of Census and Statistics, Sri Lanka Labour Force Statistics Quarterly Bulletin, First Quarter 2026, ISSN 1391-3050, Issue 112.',
        href: 'https://www.statistics.gov.lk/Resource/en/LabourForce/Bulletins/LFS_Q1_Bulletin_2026.pdf',
      },
      {
        tag: 'Population benchmark',
        citation:
          'Department of Census and Statistics, Census of Population and Housing 2024 — final report, released 10 April 2026.',
        href: 'https://www.statistics.gov.lk/qlink/PressReleases/press_note_CPH_2024_En',
      },
      {
        tag: 'Occupational AI exposure',
        citation:
          'Gmyrek, Berg, Kamiński, Konopczyński, Ładna, Nafradi, Rosłaniec & Troszyński, Generative AI and Jobs: A Refined Global Index of Occupational Exposure, ILO Working Paper 140, May 2025.',
        href: 'https://www.ilo.org/sites/default/files/2025-05/WP140_web.pdf',
      },
      {
        tag: 'Earnings & cross-country structure',
        citation:
          'ILOSTAT SDMX, series EAR_EMTM_SEX_OCU_NB and EMP_TEMP_SEX_OCU_NB, retrieved 28 July 2026.',
        href: 'https://sdmx.ilo.org/',
      },
      {
        tag: 'Migration & remittances',
        citation:
          'Sri Lanka Bureau of Foreign Employment, Annual Statistics of Foreign Employment 2024; Central Bank of Sri Lanka, Quarterly Bulletin of Workers’ Remittances and Labour Migration, Q3 2025; CBSL Annual Economic Review 2025.',
        href: 'https://www.cbsl.gov.lk/en/news/cbsl-releases-aer-2025',
      },
    ],
    reportHref: '/reports/sri-lanka-job-market-2026.html',
    citation: `Azmy, Z. (2026). Sri Lanka Job Market Visualizer: an evidence review of the national employment structure. Retrieved from ${siteUrl}/research/sri-lanka-job-market-2026`,
    accent: '#CDEB45',
    featured: true,
  },
]

export function getPublication(slug: string) {
  return researchPublications.find((p) => p.slug === slug)
}

export const publicationsByDate = [...researchPublications].sort(
  (a, b) => new Date(b.published).getTime() - new Date(a.published).getTime(),
)
