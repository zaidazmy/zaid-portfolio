import { Reveal } from '@/components/ui/Reveal'
import { stats } from '@/lib/content/site'

export function IntroStatement() {
    return (
        <section className="border-t border-border py-24 md:py-32">
            <div className="mx-auto max-w-content px-6">
                <Reveal>
                    <span className="section-label mb-8">01 / What I do</span>
                </Reveal>
                <Reveal delay={0.05}>
                    <p className="max-w-4xl font-heading text-2xl leading-[1.5] text-text sm:text-3xl md:text-[2.5rem] md:leading-[1.4]">
                        I think in <span className="text-accent">systems</span>, work across{' '}
                        <span className="italic">design and strategy</span> at the same time, and put{' '}
                        <span className="text-accent">AI</span> into every workflow — so ideas become{' '}
                        products, brands, and automations that actually{' '}
                        <span className="italic">move people</span>.
                    </p>
                </Reveal>

                <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
                    {stats.map((s, i) => (
                        <Reveal key={s.label} delay={i * 0.08}>
                            <div className="h-full bg-surface p-6 md:p-8">
                                <div className="font-display text-3xl font-semibold tracking-tight text-accent md:text-4xl">
                                    {s.value}
                                </div>
                                <div className="mt-2 font-body text-sm text-text">{s.label}</div>
                                <div className="mt-0.5 font-label text-[10px] uppercase tracking-wider text-faint">
                                    {s.sub}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
