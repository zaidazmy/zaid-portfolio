import type { Metadata } from 'next'
import Link from 'next/link'
import { GraduationCap, Palette, BookOpen, Check, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { services, profile } from '@/lib/content/site'

export const metadata: Metadata = {
    title: 'Freelance',
    description:
        'Three fixed-price design packages from Zaid Azmy — learning-material systems, identity refreshes and document design. Fixed scope, fixed dates, never hourly.',
}

const icons: Record<string, LucideIcon> = { GraduationCap, Palette, BookOpen }

const processSteps = [
    { num: '01', title: 'Scope', desc: 'One conversation to agree exactly what you get and what you do not. Written down before anything starts.' },
    { num: '02', title: 'Structure', desc: 'The unglamorous half — sequence, hierarchy, the system the finished thing has to sit inside.' },
    { num: '03', title: 'Design', desc: 'The visible half. AI does the template and production work; my hands do anything that carries your name.' },
    { num: '04', title: 'Hand over', desc: 'Files, templates and a short guide, so your team can keep it consistent without me.' },
]

export default function ServicesPage() {
    return (
        <div className="pt-32">
            {/* Hero */}
            <section className="mx-auto max-w-content px-6 pb-16">
                <span className="section-label mb-6">Freelance</span>
                <h1 className="max-w-4xl font-display text-5xl font-semibold tracking-tight text-text md:text-7xl">
                    Three things I take on,{' '}
                    <span className="font-heading font-normal italic text-accent">fixed price</span>.
                </h1>
                <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-muted md:text-lg">
                    Bounded projects for institutions and organizations — a fixed scope, a fixed price and
                    a fixed delivery date agreed before I start. Never hourly, never open-ended. Anything
                    outside these three, ask me and I&apos;ll tell you honestly whether I&apos;m the right
                    person.
                </p>
            </section>

            {/* Packages */}
            <section className="mx-auto max-w-content px-6 py-16">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {services.map((service, i) => {
                        const Icon = icons[service.icon] ?? GraduationCap
                        return (
                            <Reveal key={service.title} delay={i * 0.08}>
                                <div className="card-hover flex h-full flex-col rounded-2xl border border-border bg-surface p-8">
                                    <div className="mb-6 flex items-center justify-between">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-label text-[10px] uppercase tracking-wider text-accent">
                                            {service.timeline}
                                        </span>
                                    </div>
                                    <h2 className="mb-3 font-display text-2xl font-semibold tracking-tight text-text">
                                        {service.title}
                                    </h2>
                                    <p className="mb-6 flex-1 font-body text-sm leading-relaxed text-muted">
                                        {service.blurb}
                                    </p>
                                    <ul className="mb-6 space-y-2">
                                        {service.deliverables.map((d) => (
                                            <li key={d} className="flex items-start gap-2 font-body text-xs text-text">
                                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" /> {d}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/contact"
                                        className="mt-auto inline-flex items-center gap-2 border-t border-border pt-5 font-label text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
                                    >
                                        Enquire <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                </div>
                            </Reveal>
                        )
                    })}
                </div>
            </section>

            {/* Terms — stated up front, because they are the actual differentiator */}
            <section className="mx-auto max-w-content border-t border-border px-6 py-24">
                <span className="section-label mb-4">The terms</span>
                <h2 className="mb-10 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
                    How I price and schedule
                </h2>
                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
                    {[
                        ['Fixed price', 'Agreed before work starts. You know the number on day one, and it does not move because the work took me longer than I thought.'],
                        ['Fixed dates', 'A delivery date, not a range. Three or four weeks, stated per package.'],
                        ['Bounded scope', 'Nothing I take on runs longer than eight weeks. If your project is bigger than that, we cut it into pieces that are not.'],
                    ].map(([title, body]) => (
                        <div key={title} className="bg-surface p-7">
                            <h3 className="mb-2 font-display text-lg font-semibold text-text">{title}</h3>
                            <p className="font-body text-sm leading-relaxed text-muted">{body}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Process */}
            <section className="mx-auto max-w-content border-t border-border px-6 py-24">
                <span className="section-label mb-4">How I work</span>
                <h2 className="mb-14 font-display text-3xl font-semibold tracking-tight text-text md:text-4xl">
                    Four steps, no surprises
                </h2>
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
                            Not sure which one you need?
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl font-body text-base text-muted">
                            Describe the problem rather than the deliverable — I&apos;ll tell you which package
                            fits, or that none of them do.
                        </p>
                        <p className="mx-auto mt-3 font-label text-[11px] uppercase tracking-[0.18em] text-faint">
                            {profile.availability.freelance} · {profile.availability.roles}
                        </p>
                        <Link
                            href="/contact"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                        >
                            Get in touch <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
