import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CaseIndex } from '@/components/case/CaseIndex'

export const metadata: Metadata = {
    title: 'Case Studies',
    description:
        'Selected work by Zaid Azmy — AI systems and automations, shipped products, full-stack apps and brand systems. From Hira to grounded AI assistants.',
}

export default function CaseStudiesPage() {
    return (
        <div className="pt-32">
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Portfolio / Case studies</span>
                <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight text-text md:text-7xl">
                    Work that{' '}
                    <span className="font-heading font-normal italic text-accent">ships</span>.
                </h1>
                <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                    Eight projects across AI &amp; automation, product, full-stack engineering and brand —
                    each one taken from idea to something real. Screenshots are bespoke mockups; the work is not.
                </p>
            </section>

            <section className="mx-auto max-w-content px-6 pb-16">
                <CaseIndex />
            </section>

            <section className="mx-auto max-w-content px-6 pb-32">
                <Link
                    href="/portfolio"
                    className="card-hover group flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-8 sm:flex-row sm:items-center"
                >
                    <div>
                        <span className="font-label text-[10px] uppercase tracking-[0.18em] text-faint">Also see</span>
                        <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-text">
                            Brand &amp; UI/UX design portfolio
                        </h2>
                        <p className="mt-1 font-body text-sm text-muted">
                            Eleven years of identity systems, UX and creative direction — the design work behind the builds.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border px-5 py-3 font-label text-xs uppercase tracking-wider text-text transition-colors group-hover:border-accent group-hover:text-accent">
                        View design <ArrowUpRight className="h-4 w-4" />
                    </span>
                </Link>
            </section>
        </div>
    )
}
