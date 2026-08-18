import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight, ArrowLeft, ArrowRight, Check } from 'lucide-react'
import Image from 'next/image'
import { CaseVisual } from '@/components/case/CaseVisual'
import { CaseGallery } from '@/components/case/CaseGallery'
import { Reveal } from '@/components/ui/Reveal'
import { caseStudies, getCaseStudy } from '@/lib/content/case-studies'

export function generateStaticParams() {
    return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const study = getCaseStudy(slug)
    if (!study) return { title: 'Case study not found' }
    return {
        title: study.title,
        description: study.summary,
        openGraph: { title: study.title, description: study.tagline },
    }
}

export default async function CaseStudyPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const study = getCaseStudy(slug)
    if (!study) notFound()

    const index = caseStudies.findIndex((c) => c.slug === slug)
    const prev = index > 0 ? caseStudies[index - 1] : null
    const next = index < caseStudies.length - 1 ? caseStudies[index + 1] : null

    const blocks = [
        { label: 'The problem', body: study.problem },
        { label: 'The approach', body: study.approach },
        { label: 'The outcome', body: study.outcome },
    ]

    return (
        <article className="pt-28">
            {/* Header */}
            <header className="mx-auto max-w-content px-6">
                <Link href="/case-studies" className="mb-8 inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-accent">
                    <ArrowLeft className="h-3.5 w-3.5" /> All case studies
                </Link>

                <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.18em]" style={{ color: study.accent }}>
                        {study.kicker}
                    </span>
                    <span className="text-border">·</span>
                    <span className="inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.18em] text-muted">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: study.accent }} />
                        {study.status}
                    </span>
                </div>

                <h1 className="max-w-4xl font-display text-4xl font-semibold tracking-tight text-text md:text-6xl">
                    {study.title}
                </h1>
                <p className="mt-5 max-w-2xl font-heading text-xl italic leading-snug text-muted md:text-2xl">
                    {study.tagline}
                </p>

                {study.links.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-3">
                        {study.links.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                target={l.external ? '_blank' : undefined}
                                rel={l.external ? 'noopener noreferrer' : undefined}
                                className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                                style={{ background: study.accent }}
                            >
                                {l.label} <ArrowUpRight className="h-4 w-4" />
                            </a>
                        ))}
                    </div>
                )}
            </header>

            {/* Hero visual */}
            <div className="mx-auto mt-12 max-w-content px-6">
                {study.cover ? (
                    <div className="relative h-[360px] w-full overflow-hidden rounded-2xl border border-border bg-surface-2 md:h-[520px]">
                        <Image
                            src={study.cover}
                            alt={`${study.title} — cover`}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 1200px"
                            className={study.coverPortrait && !study.coverWide ? 'object-cover object-top' : 'object-cover object-center'}
                        />
                    </div>
                ) : (
                    <div className="h-[340px] w-full overflow-hidden rounded-2xl border border-border bg-surface p-6 md:h-[460px] md:p-10">
                        <CaseVisual visual={study.visual} accent={study.accent} title={study.title} caption={study.visualCaption} className="h-full" />
                    </div>
                )}
            </div>

            {/* Meta bar */}
            <div className="mx-auto mt-6 max-w-content px-6">
                <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
                    {[
                        { k: 'Role', v: study.role },
                        { k: 'Timeframe', v: study.timeframe },
                        { k: 'Focus', v: study.categories.join(' · ') },
                        { k: 'Year', v: study.year },
                    ].map((m) => (
                        <div key={m.k} className="bg-surface p-5">
                            <div className="mb-1 font-label text-[10px] uppercase tracking-wider text-faint">{m.k}</div>
                            <div className="font-body text-sm text-text">{m.v}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Body */}
            <div className="mx-auto mt-20 max-w-content px-6">
                <div className="grid gap-16 lg:grid-cols-[1fr_320px]">
                    {/* Main */}
                    <div className="max-w-2xl">
                        <Reveal>
                            <p className="mb-14 font-heading text-2xl leading-[1.5] text-text md:text-[1.75rem]">
                                {study.summary}
                            </p>
                        </Reveal>

                        <div className="space-y-12">
                            {blocks.map((b, i) => (
                                <Reveal key={b.label} delay={i * 0.05}>
                                    <div>
                                        <span className="section-label mb-4">{b.label}</span>
                                        <p className="font-body text-base leading-relaxed text-muted md:text-lg">{b.body}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                        {/* Contributions */}
                        <Reveal>
                            <div className="mt-14">
                                <span className="section-label mb-5">What I did</span>
                                <ul className="space-y-3">
                                    {study.contributions.map((c) => (
                                        <li key={c} className="flex items-start gap-3">
                                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full" style={{ background: `${study.accent}22` }}>
                                                <Check className="h-3 w-3" style={{ color: study.accent }} />
                                            </span>
                                            <span className="font-body text-base text-text">{c}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <span className="section-label mb-5">By the numbers</span>
                            <div className="space-y-5">
                                {study.metrics.map((m) => (
                                    <div key={m.label}>
                                        <div className="font-display text-3xl font-semibold tracking-tight" style={{ color: study.accent }}>
                                            {m.value}
                                        </div>
                                        <div className="font-label text-[10px] uppercase tracking-wider text-faint">{m.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <span className="section-label mb-5">Highlights</span>
                            <ul className="space-y-2.5">
                                {study.highlights.map((h) => (
                                    <li key={h} className="flex items-start gap-2 font-body text-sm text-muted">
                                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full" style={{ background: study.accent }} />
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="rounded-2xl border border-border bg-surface p-6">
                            <span className="section-label mb-5">Stack</span>
                            <div className="flex flex-wrap gap-1.5">
                                {study.stack.map((s) => (
                                    <span key={s} className="rounded-full border border-border px-2.5 py-1 font-label text-[10px] uppercase tracking-wider text-text">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Gallery */}
            {study.gallery && study.gallery.length > 0 && (
                <div className="mx-auto mt-20 max-w-content px-6">
                    <Reveal>
                        <span className="section-label mb-6">
                            {study.coverPortrait ? 'Real screenshots' : 'From the work'}
                        </span>
                    </Reveal>
                    <Reveal delay={0.05}>
                        <CaseGallery images={study.gallery} portrait={study.coverPortrait} title={study.title} />
                    </Reveal>
                </div>
            )}

            {/* Prev / Next */}
            <div className="mx-auto mt-24 max-w-content border-t border-border px-6 py-12">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {prev ? (
                        <Link href={`/case-studies/${prev.slug}`} className="card-hover group rounded-2xl border border-border bg-surface p-6">
                            <span className="mb-2 inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-wider text-faint">
                                <ArrowLeft className="h-3 w-3" /> Previous
                            </span>
                            <div className="font-display text-lg font-semibold text-text group-hover:text-accent">{prev.title}</div>
                        </Link>
                    ) : <div />}
                    {next && (
                        <Link href={`/case-studies/${next.slug}`} className="card-hover group rounded-2xl border border-border bg-surface p-6 text-right md:col-start-2">
                            <span className="mb-2 inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-wider text-faint">
                                Next <ArrowRight className="h-3 w-3" />
                            </span>
                            <div className="font-display text-lg font-semibold text-text group-hover:text-accent">{next.title}</div>
                        </Link>
                    )}
                </div>
            </div>

            {/* CTA */}
            <div className="mx-auto max-w-content px-6 pb-28 text-center">
                <p className="mb-5 font-heading text-2xl italic text-muted md:text-3xl">Have something like this in mind?</p>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5">
                    Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
                </Link>
            </div>
        </article>
    )
}
