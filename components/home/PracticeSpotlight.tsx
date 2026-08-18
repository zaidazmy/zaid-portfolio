import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { getCaseStudy } from '@/lib/content/case-studies'
import { CaseVisual } from '@/components/case/CaseVisual'
import { cn } from '@/lib/utils'

interface Props {
    slug: string
    /** e.g. "04 / Event & brand design" */
    label: string
    /** flip the visual to the left on desktop, so consecutive sections alternate */
    reverse?: boolean
}

/**
 * One case study, given a full editorial section. Used for the pieces of
 * evidence that carry the lead lane — event design and learning design — where
 * a grid card would undersell the work.
 */
export function PracticeSpotlight({ slug, label, reverse = false }: Props) {
    const study = getCaseStudy(slug)
    if (!study) return null

    return (
        <section className="border-t border-border py-24 md:py-32">
            <div className="mx-auto max-w-content px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    <div className={cn(reverse && 'lg:order-last')}>
                        <Reveal>
                            <span className="section-label mb-6" style={{ color: study.accent }}>
                                {label}
                            </span>
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 className="font-display text-3xl font-semibold tracking-tight text-text md:text-5xl">
                                {study.title}
                            </h2>
                            <p className="mt-3 max-w-lg font-heading text-lg italic text-muted">
                                {study.tagline}
                            </p>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-muted">
                                {study.summary}
                            </p>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <ul className="mt-7 space-y-2.5">
                                {study.contributions.slice(0, 4).map((c) => (
                                    <li key={c} className="flex items-start gap-3 font-body text-sm text-text">
                                        <Check
                                            className="mt-0.5 h-4 w-4 shrink-0"
                                            style={{ color: study.accent }}
                                        />
                                        {c}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <Link
                                    href={`/case-studies/${study.slug}`}
                                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                                >
                                    Read the case study <ArrowUpRight className="h-4 w-4" />
                                </Link>
                                <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">
                                    {study.timeframe} · {study.role}
                                </span>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.1} className={cn(reverse && 'lg:order-first')}>
                        <div className="relative">
                            {study.cover ? (
                                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-surface-2 shadow-2xl">
                                    <Image
                                        src={study.cover}
                                        alt={`${study.title} — preview`}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 520px"
                                        className="object-cover"
                                    />
                                </div>
                            ) : (
                                <CaseVisual
                                    visual={study.visual}
                                    accent={study.accent}
                                    title={study.title}
                                    caption={study.visualCaption}
                                    className="aspect-[4/3] rounded-3xl"
                                />
                            )}
                            <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
                                {study.metrics.slice(0, 3).map((m) => (
                                    <div key={m.label} className="bg-surface px-4 py-4">
                                        <dt className="font-display text-lg font-semibold text-text">{m.value}</dt>
                                        <dd className="mt-1 font-label text-[9px] uppercase tracking-[0.14em] text-faint">
                                            {m.label}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
