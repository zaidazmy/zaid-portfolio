import type { Metadata } from 'next'
import Link from 'next/link'
import { Workflow, Rocket, Palette, TrendingUp, Check, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { services } from '@/lib/content/site'

export const metadata: Metadata = {
    title: 'Services',
    description:
        'AI workflow & automation, AI product builds, brand strategy and growth marketing — consulting from Zaid Azmy that ends in shipped things.',
}

const icons: Record<string, LucideIcon> = { Workflow, Rocket, Palette, TrendingUp }

const processSteps = [
    { num: '01', title: 'Map', desc: 'I learn how you actually work — the goals, the friction, the workflows worth changing.' },
    { num: '02', title: 'Strategise', desc: 'A clear plan: where AI helps, what to build, and how success is measured.' },
    { num: '03', title: 'Build', desc: 'I design and ship the automation, product or brand — hands on the keys, not just slides.' },
    { num: '04', title: 'Enable', desc: 'Your team gets the SOPs, the training, and the iterations to run it without me.' },
]

export default function ServicesPage() {
    return (
        <div className="pt-32">
            {/* Hero */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Services</span>
                <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight text-text md:text-7xl">
                    Strategy that ends in{' '}
                    <span className="font-heading font-normal italic text-accent">shipped</span> things.
                </h1>
                <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                    I work across design, strategy and engineering at once — so you get one person who can own
                    the vision from concept to execution, with AI folded in to make it faster.
                </p>
            </section>

            {/* Services */}
            <section className="mx-auto max-w-content px-6 py-16">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {services.map((service, i) => {
                        const Icon = icons[service.icon] ?? Workflow
                        return (
                            <Reveal key={service.title} delay={(i % 2) * 0.08}>
                                <div className="card-hover flex h-full flex-col rounded-2xl border border-border bg-surface p-8">
                                    <div className="mb-6 flex items-center justify-between">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="font-label text-xs text-faint">0{i + 1}</span>
                                    </div>
                                    <h3 className="mb-3 font-display text-2xl font-semibold tracking-tight text-text">{service.title}</h3>
                                    <p className="mb-6 flex-1 font-body text-sm leading-relaxed text-muted">{service.blurb}</p>
                                    <ul className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                        {service.deliverables.map((d) => (
                                            <li key={d} className="flex items-center gap-2 font-body text-xs text-text">
                                                <Check className="h-3.5 w-3.5 shrink-0 text-accent" /> {d}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="/contact" className="mt-auto inline-flex items-center gap-2 border-t border-border pt-5 font-label text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent">
                                        Enquire <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </section>

            {/* Process */}
            <section className="mx-auto max-w-content px-6 py-24 border-t border-border">
                <span className="section-label mb-4">How I work</span>
                <h2 className="mb-14 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">A simple, honest process</h2>
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {processSteps.map((step, i) => (
                        <Reveal key={step.num} delay={i * 0.06}>
                            <div className="rounded-2xl border border-border bg-surface p-6">
                                <span className="font-display text-4xl font-semibold text-accent">{step.num}</span>
                                <h3 className="mb-2 mt-3 font-display text-lg font-semibold text-text">{step.title}</h3>
                                <p className="font-body text-sm leading-relaxed text-muted">{step.desc}</p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="mx-auto max-w-content px-6 pb-28">
                <div className="relative overflow-hidden rounded-3xl border border-border bg-surface bg-grid-lines px-8 py-16 text-center md:py-20">
                    <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />
                    <div className="relative">
                        <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-text md:text-5xl">
                            Not sure where AI fits yet?
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl font-body text-base text-muted">
                            That&apos;s the first conversation. Tell me about the work — I&apos;ll tell you honestly where it helps.
                        </p>
                        <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5">
                            Get in touch <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
