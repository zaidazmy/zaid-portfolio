import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { hira } from '@/lib/content/site'

export function HiraSpotlight() {
    return (
        <section id="hira" className="relative scroll-mt-20 border-t border-border py-24 md:py-32">
            <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-jade/10 blur-[120px]" />
            <div className="relative mx-auto max-w-content px-6">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    {/* Copy */}
                    <div>
                        <Reveal>
                            <span className="section-label mb-6" style={{ color: '#3DD68C' }}>
                                03 / The startup
                            </span>
                        </Reveal>
                        <Reveal delay={0.05}>
                            <div className="mb-5 flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-jade/40 bg-jade/10 font-heading text-xl italic text-jade">
                                    ح
                                </span>
                                <div>
                                    <h2 className="font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
                                        {hira.name}
                                    </h2>
                                    <p className="font-heading text-sm italic text-jade">{hira.slogan}</p>
                                </div>
                            </div>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <p className="mb-6 max-w-lg font-body text-base leading-relaxed text-muted md:text-lg">
                                {hira.description}
                            </p>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <div className="mb-8 flex flex-wrap gap-2">
                                {['8 languages', 'Streaks & audio', 'Free · no ads', 'Tamil & Sinhala'].map((t) => (
                                    <span key={t} className="rounded-full border border-border px-3 py-1.5 font-label text-[10px] uppercase tracking-wider text-text">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </Reveal>
                        <Reveal delay={0.2}>
                            <div className="flex flex-wrap items-center gap-4">
                                <a
                                    href={hira.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-jade px-6 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                                >
                                    Visit hiracircle.com <ArrowUpRight className="h-4 w-4" />
                                </a>
                                <Link
                                    href="/case-studies/hira"
                                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-jade hover:text-jade"
                                >
                                    Read the case study
                                </Link>
                            </div>
                        </Reveal>
                    </div>

                    {/* Visual — real app screenshots */}
                    <Reveal delay={0.1} className="order-first lg:order-last">
                        <div className="relative mx-auto flex max-w-md items-end justify-center gap-4">
                            <div className="relative aspect-[9/16] w-1/2 translate-y-4 overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-2xl">
                                <Image src="/images/cases/hira/shot-2.jpg" alt="Hira — Ma'thurat Global app" fill sizes="200px" className="object-cover object-top" />
                            </div>
                            <div className="relative aspect-[9/16] w-1/2 -translate-y-4 overflow-hidden rounded-2xl border border-jade/30 bg-surface-2 shadow-2xl">
                                <Image src="/images/cases/hira/shot-1.jpg" alt="Hira — Ma'thurat Global app" fill sizes="200px" className="object-cover object-top" />
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
