import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { CaseCard } from '@/components/case/CaseCard'
import { getFeaturedCaseStudies } from '@/lib/content/case-studies'

export function FeaturedCaseStudies() {
    const studies = getFeaturedCaseStudies()
    return (
        <section className="border-t border-border py-24 md:py-32">
            <div className="mx-auto max-w-content px-6">
                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Reveal>
                            <span className="section-label mb-5">02 / Case studies</span>
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-text md:text-5xl">
                                Selected work — from{' '}
                                <span className="font-heading font-normal italic text-accent">AI systems</span>{' '}
                                to shipped products
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={0.1}>
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-2 whitespace-nowrap font-label text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
                        >
                            All case studies <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {studies.map((study, i) => (
                        <Reveal key={study.slug} delay={(i % 2) * 0.08}>
                            <CaseCard study={study} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
