import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { getFlagship } from '@/lib/content/case-studies'

/** concept → UX → localization → release, stated as an arc rather than a list */
const arc = [
    { step: 'Concept', note: 'What the thing is for, and who is left out by everything that exists.' },
    { step: 'Content', note: 'Eight parallel translations structured before a single screen was drawn.' },
    { step: 'UX & UI', note: 'One reading layout that holds every script, at every line length.' },
    { step: 'Release', note: 'Built, signed and shipped — store listing included.' },
]

export function FlagshipCase() {
    const study = getFlagship()

    return (
        <section className="relative border-t border-border py-24 md:py-32">
            <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-jade/10 blur-[120px]" />
            <div className="relative mx-auto max-w-content px-6">
                <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
                    {/* Copy */}
                    <div>
                        <Reveal>
                            <span className="section-label mb-6" style={{ color: study.accent }}>
                                02 / The flagship
                            </span>
                        </Reveal>

                        <Reveal delay={0.05}>
                            <h2 className="font-display text-4xl font-semibold tracking-tight text-text md:text-6xl">
                                {study.title}
                            </h2>
                            <p className="mt-3 max-w-lg font-heading text-lg italic text-muted md:text-xl">
                                {study.tagline}
                            </p>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p className="mt-7 max-w-xl font-body text-base leading-relaxed text-muted">
                                {study.summary}
                            </p>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <dl className="mt-9 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
                                {study.metrics.map((m) => (
                                    <div key={m.label} className="bg-surface px-4 py-4">
                                        <dt className="font-display text-xl font-semibold text-text md:text-2xl">
                                            {m.value}
                                        </dt>
                                        <dd className="mt-1 font-label text-[10px] uppercase tracking-[0.14em] text-faint">
                                            {m.label}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </Reveal>

                        <Reveal delay={0.2}>
                            <ol className="mt-9 space-y-0 border-l border-border pl-6">
                                {arc.map((a, i) => (
                                    <li key={a.step} className="relative pb-5 last:pb-0">
                                        <span
                                            className="absolute -left-[1.9rem] top-1 h-2.5 w-2.5 rounded-full border-2 border-bg"
                                            style={{ background: study.accent }}
                                        />
                                        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-faint">
                                            0{i + 1}
                                        </span>
                                        <h3 className="font-display text-base font-semibold text-text">{a.step}</h3>
                                        <p className="mt-0.5 max-w-md font-body text-sm leading-relaxed text-muted">
                                            {a.note}
                                        </p>
                                    </li>
                                ))}
                            </ol>
                        </Reveal>

                        <Reveal delay={0.25}>
                            <Link
                                href={`/case-studies/${study.slug}`}
                                className="mt-9 inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                                style={{ background: study.accent }}
                            >
                                Read the case study <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </Reveal>
                    </div>

                    {/* Screens */}
                    <Reveal delay={0.1}>
                        <div className="grid grid-cols-2 gap-4">
                            {(study.gallery ?? []).slice(0, 4).map((src, i) => (
                                <div
                                    key={src}
                                    className={`relative aspect-[9/19] overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-xl ${
                                        i % 2 === 1 ? 'mt-8' : ''
                                    }`}
                                >
                                    <Image
                                        src={src}
                                        alt={`${study.title} — app screen ${i + 1}`}
                                        fill
                                        sizes="(max-width: 1024px) 45vw, 240px"
                                        className="object-cover object-top"
                                    />
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
