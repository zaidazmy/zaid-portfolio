import type { Metadata } from 'next'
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

            <section className="mx-auto max-w-content px-6 pb-32">
                <CaseIndex />
            </section>
        </div>
    )
}
