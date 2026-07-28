import Link from 'next/link'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { publicationsByDate } from '@/lib/content/research'

export function ResearchSpotlight() {
    const featured = publicationsByDate.find((p) => p.featured) ?? publicationsByDate[0]
    if (!featured) return null

    return (
        <section id="research" className="relative scroll-mt-20 border-t border-border py-24 md:py-32">
            <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
            <div className="relative mx-auto max-w-content px-6">
                <Reveal>
                    <span className="section-label mb-5">06 / Research</span>
                </Reveal>
                <Reveal delay={0.05}>
                    <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-tight text-text md:text-5xl">
                        Independent studies, built from{' '}
                        <span className="font-heading font-normal italic text-accent">primary sources</span>.
                    </h2>
                </Reveal>
                <Reveal delay={0.1}>
                    <p className="mt-5 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                        Not opinion pieces. Statistical office publications, official microdata APIs and working
                        papers, reconciled cell by cell — with every calculation stated and every gap left visible.
                    </p>
                </Reveal>

                <Reveal delay={0.15}>
                    <article className="card-hover mt-12 rounded-2xl border border-border bg-surface p-7 md:p-10">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                            <span className="font-label text-[10px] uppercase tracking-[0.18em] text-accent">
                                {featured.kind}
                            </span>
                            <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">
                                {featured.region}
                            </span>
                            <time
                                dateTime={featured.published}
                                className="font-label text-[10px] uppercase tracking-[0.18em] text-faint"
                            >
                                {featured.publishedLabel}
                            </time>
                        </div>

                        <Link href={`/research/${featured.slug}`} className="group mt-4 block">
                            <h3 className="font-display text-2xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent md:text-4xl">
                                {featured.title}
                            </h3>
                            <p className="mt-2 max-w-2xl font-heading text-lg italic text-muted md:text-xl">
                                {featured.subtitle}
                            </p>
                        </Link>

                        <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-muted md:text-base">
                            {featured.summary}
                        </p>

                        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
                            {featured.scale.map((s) => (
                                <div key={s.label} className="bg-surface-2 px-4 py-4">
                                    <dt className="font-label text-[10px] uppercase tracking-[0.14em] text-faint">
                                        {s.label}
                                    </dt>
                                    <dd className="mt-1 font-display text-xl font-semibold text-text md:text-2xl">
                                        {s.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link
                                href={`/research/${featured.slug}`}
                                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                            >
                                Read the study <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <a
                                href={featured.reportHref}
                                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                            >
                                Open the visualizer <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                        </div>
                    </article>
                </Reveal>

                {publicationsByDate.length > 1 && (
                    <Reveal delay={0.2}>
                        <div className="mt-10">
                            <Link
                                href="/research"
                                className="font-label text-sm uppercase tracking-[0.2em] text-accent transition-colors hover:text-accent/80"
                            >
                                All research →
                            </Link>
                        </div>
                    </Reveal>
                )}
            </div>
        </section>
    )
}
