import Link from 'next/link'
import { Workflow, Rocket, Palette, TrendingUp, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { services } from '@/lib/content/site'

const icons: Record<string, LucideIcon> = { Workflow, Rocket, Palette, TrendingUp }

export function ServicesPreview() {
    return (
        <section className="border-t border-border py-24 md:py-32">
            <div className="mx-auto max-w-content px-6">
                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Reveal>
                            <span className="section-label mb-5">04 / How I help</span>
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-text md:text-5xl">
                                Consulting that ends in{' '}
                                <span className="font-heading font-normal italic text-accent">shipped</span> things
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={0.1}>
                        <Link href="/services" className="inline-flex items-center gap-2 whitespace-nowrap font-label text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent">
                            Full services <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {services.map((service, i) => {
                        const Icon = icons[service.icon] ?? Workflow
                        return (
                            <Reveal key={service.title} delay={(i % 2) * 0.08}>
                                <div className="card-hover flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
                                    <div className="mb-5 flex items-center justify-between">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="font-label text-xs text-faint">0{i + 1}</span>
                                    </div>
                                    <h3 className="mb-2 font-display text-xl font-semibold tracking-tight text-text">
                                        {service.title}
                                    </h3>
                                    <p className="mb-5 flex-1 font-body text-sm leading-relaxed text-muted">
                                        {service.blurb}
                                    </p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {service.deliverables.map((d) => (
                                            <span key={d} className="rounded-full border border-border px-2.5 py-1 font-label text-[9px] uppercase tracking-wider text-faint">
                                                {d}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
