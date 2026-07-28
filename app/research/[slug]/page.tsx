import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import { getPublication, researchPublications } from '@/lib/content/research'

export function generateStaticParams() {
    return researchPublications.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>
}): Promise<Metadata> {
    const { slug } = await params
    const pub = getPublication(slug)
    if (!pub) return { title: 'Research' }
    return {
        title: pub.title,
        description: pub.summary,
        alternates: { canonical: `/research/${pub.slug}` },
        openGraph: {
            title: pub.title,
            description: pub.summary,
            type: 'article',
            publishedTime: pub.published,
            url: `/research/${pub.slug}`,
            images: [{ url: '/images/hero-banner.jpg', width: 1672, height: 941, alt: pub.title }],
        },
        twitter: {
            card: 'summary_large_image',
            title: pub.title,
            description: pub.summary,
            images: ['/images/hero-banner.jpg'],
        },
    }
}

export default async function PublicationPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const pub = getPublication(slug)
    if (!pub) notFound()

    return (
        <div className="pt-32">
            {/* ── masthead ─────────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-12">
                <Link
                    href="/research"
                    className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
                >
                    <ArrowLeft className="h-3.5 w-3.5" /> All research
                </Link>

                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-accent">{pub.kind}</span>
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">{pub.region}</span>
                    <time
                        dateTime={pub.published}
                        className="font-label text-[10px] uppercase tracking-[0.18em] text-faint"
                    >
                        {pub.publishedLabel}
                    </time>
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">
                        {pub.readingTime}
                    </span>
                </div>

                <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold tracking-tight text-text md:text-6xl">
                    {pub.title}
                </h1>
                <p className="mt-4 max-w-3xl font-heading text-xl italic text-muted md:text-2xl">{pub.subtitle}</p>

                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <a
                        href={pub.reportHref}
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-label text-[11px] uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                    >
                        Open the interactive visualizer <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <span className="font-body text-xs text-faint">
                        Opens the full report — treemap, charts and data tables.
                    </span>
                </div>
            </section>

            {/* ── scale strip ──────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
                    {pub.scale.map((s) => (
                        <div key={s.label} className="bg-surface px-5 py-5">
                            <dt className="font-label text-[10px] uppercase tracking-[0.14em] text-faint">{s.label}</dt>
                            <dd className="mt-1.5 font-display text-2xl font-semibold text-text md:text-3xl">
                                {s.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* ── abstract ─────────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Abstract</span>
                <div className="max-w-3xl">
                    {pub.abstract.map((para, i) => (
                        <p
                            key={i}
                            className={
                                i === 0
                                    ? 'font-body text-lg leading-relaxed text-text md:text-xl'
                                    : 'mt-5 font-body text-base leading-relaxed text-muted md:text-lg'
                            }
                        >
                            {para}
                        </p>
                    ))}
                </div>
            </section>

            {/* ── findings ─────────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Key findings</span>
                <div className="grid gap-5 md:grid-cols-2">
                    {pub.findings.map((f) => (
                        <div key={f.label} className="rounded-2xl border border-border bg-surface p-7">
                            <div className="font-display text-4xl font-semibold tracking-tight text-accent md:text-5xl">
                                {f.stat}
                            </div>
                            <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-text">
                                {f.label}
                            </h3>
                            <p className="mt-2 font-body text-sm leading-relaxed text-muted">{f.detail}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── method & limitations ─────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <div className="grid gap-10 md:grid-cols-2">
                    <div>
                        <span className="section-label mb-6">Method</span>
                        <ul className="flex flex-col gap-4">
                            {pub.method.map((m, i) => (
                                <li key={i} className="flex gap-3 font-body text-sm leading-relaxed text-muted">
                                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                                    {m}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <span className="section-label mb-6">Limitations</span>
                        <ul className="flex flex-col gap-4">
                            {pub.limitations.map((l, i) => (
                                <li key={i} className="flex gap-3 font-body text-sm leading-relaxed text-muted">
                                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-sand" />
                                    {l}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── sources ──────────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Sources</span>
                <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border">
                    {pub.sources.map((s) => (
                        <div key={s.citation} className="bg-surface px-6 py-5">
                            <span className="font-label text-[10px] uppercase tracking-[0.14em] text-accent">
                                {s.tag}
                            </span>
                            <p className="mt-1.5 font-body text-sm leading-relaxed text-muted">
                                {s.citation}{' '}
                                {s.href && (
                                    <a
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 whitespace-nowrap text-text underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                                    >
                                        View <ExternalLink className="h-3 w-3" />
                                    </a>
                                )}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── citation ─────────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Cite this</span>
                <p className="max-w-3xl rounded-2xl border border-border bg-surface-2 p-6 font-label text-xs leading-relaxed text-muted">
                    {pub.citation}
                </p>
            </section>

            {/* ── closing CTA ──────────────────────────────────────────── */}
            <section className="mx-auto max-w-content px-6 pb-32">
                <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center">
                    <div>
                        <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">
                            Working with data like this
                        </span>
                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-text">
                            Need the same treatment for your market?
                        </h2>
                        <p className="mt-1 max-w-xl font-body text-sm text-muted">
                            Market research, business-process modelling and decision tools built on sources you can
                            check — not dashboards that guess.
                        </p>
                    </div>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border px-5 py-3 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                    >
                        Start a conversation <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>
        </div>
    )
}
