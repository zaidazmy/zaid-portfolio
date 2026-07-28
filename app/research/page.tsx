import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { publicationsByDate } from '@/lib/content/research'

export const metadata: Metadata = {
    title: 'Research',
    description:
        'Independent research and interactive data studies by Zaid Azmy — labour markets, AI exposure and the economics of automation, built from primary sources.',
}

export default function ResearchPage() {
    return (
        <div className="pt-32">
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Research / Publications</span>
                <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight text-text md:text-7xl">
                    Questions worth{' '}
                    <span className="font-heading font-normal italic text-accent">measuring</span>.
                </h1>
                <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                    Independent studies built from primary sources — statistical office publications, official
                    microdata APIs and peer-reviewed working papers. Every figure is traceable, every calculation
                    is stated, and where the data does not exist the panel stays empty rather than being filled in.
                </p>
            </section>

            <section className="mx-auto max-w-content px-6 pb-32">
                <div className="flex flex-col gap-6">
                    {publicationsByDate.map((p) => (
                        <article
                            key={p.slug}
                            className="card-hover rounded-2xl border border-border bg-surface p-7 md:p-9"
                        >
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                <span className="font-label text-[10px] uppercase tracking-[0.18em] text-accent">
                                    {p.kind}
                                </span>
                                <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">
                                    {p.region}
                                </span>
                                <time
                                    dateTime={p.published}
                                    className="font-label text-[10px] uppercase tracking-[0.18em] text-faint"
                                >
                                    {p.publishedLabel}
                                </time>
                            </div>

                            <Link href={`/research/${p.slug}`} className="group mt-4 block">
                                <h2 className="font-display text-2xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent md:text-4xl">
                                    {p.title}
                                </h2>
                                <p className="mt-2 max-w-3xl font-heading text-lg italic text-muted md:text-xl">
                                    {p.subtitle}
                                </p>
                            </Link>

                            <p className="mt-5 max-w-3xl font-body text-sm leading-relaxed text-muted md:text-base">
                                {p.summary}
                            </p>

                            <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                                {p.scale.map((s) => (
                                    <div key={s.label} className="bg-surface-2 px-4 py-3">
                                        <dt className="font-label text-[10px] uppercase tracking-[0.14em] text-faint">
                                            {s.label}
                                        </dt>
                                        <dd className="mt-1 font-display text-xl font-semibold text-text">{s.value}</dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <Link
                                    href={`/research/${p.slug}`}
                                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-label text-[11px] uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                                >
                                    Read the study <ArrowUpRight className="h-4 w-4" />
                                </Link>
                                <a
                                    href={p.reportHref}
                                    className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 font-label text-[11px] uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                                >
                                    Open the visualizer <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    )
}
