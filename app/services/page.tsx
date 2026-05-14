import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { getServices, getDefaultServices } from '@/lib/queries/services'

export const revalidate = 60

export const metadata: Metadata = {
    title: 'Services',
    description: 'Brand identity design, digital marketing strategy, UI/UX design, creative direction, and more from Zaid Azmy.',
}

const processSteps = [
    { num: '01', title: 'Discover', desc: 'Understanding your brand, audience, and goals through research and conversation.' },
    { num: '02', title: 'Strategize', desc: 'Developing a clear creative strategy and project roadmap.' },
    { num: '03', title: 'Create', desc: 'Designing and building with attention to every detail.' },
    { num: '04', title: 'Deliver', desc: 'Final handoff with documentation and ongoing support.' },
]

export default async function ServicesPage() {
    let services = await getServices()
    if (services.length === 0) services = getDefaultServices()

    return (
        <div className="pt-24">
            {/* Hero */}
            <section className="max-w-7xl mx-auto px-6 py-16 border-b border-border">
                <h1 className="font-display text-6xl md:text-8xl text-text mb-4">What I Do</h1>
                <p className="font-body text-sm text-muted max-w-xl">
                    End-to-end creative services — from brand strategy to execution. Every project is treated with the same level of care and precision.
                </p>
            </section>

            {/* Services Grid */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="bg-surface border border-border p-8 hover-glow transition-all duration-300 group flex flex-col"
                        >
                            <div className="text-4xl mb-4">{service.icon || '✦'}</div>
                            <h3 className="font-heading text-xl text-text mb-3 group-hover:text-accent transition-colors">
                                {service.title}
                            </h3>
                            <p className="font-body text-sm text-muted mb-6 flex-1">{service.description}</p>

                            {service.deliverables.length > 0 && (
                                <ul className="space-y-2 mb-6">
                                    {service.deliverables.map((d) => (
                                        <li key={d} className="flex items-center gap-2 font-body text-xs text-text">
                                            <Check className="w-3 h-3 text-accent flex-shrink-0" /> {d}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                                <span className="font-display text-2xl text-accent">{service.price_label}</span>
                                <Button variant="outlined" size="sm" asChild href="/contact">
                                    Get a Quote →
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Process */}
            <section className="max-w-7xl mx-auto px-6 py-24 border-t border-border">
                <SectionLabel number="—" text="PROCESS" />
                <h2 className="font-heading text-3xl md:text-4xl text-text mt-4 mb-12">How I Work</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {processSteps.map((step) => (
                        <div key={step.num}>
                            <span className="font-display text-4xl text-accent">{step.num}</span>
                            <h3 className="font-heading text-lg text-text mt-2 mb-2">{step.title}</h3>
                            <p className="font-body text-sm text-muted">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-accent py-20">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="font-display text-4xl md:text-6xl text-black mb-6">Ready to start?</h2>
                    <Button variant="filled" size="lg" asChild href="/contact" className="bg-black text-accent hover:bg-black/90">
                        Get in Touch →
                    </Button>
                </div>
            </section>
        </div>
    )
}
