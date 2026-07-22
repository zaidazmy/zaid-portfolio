import { capabilities } from '@/lib/content/site'

export function CapabilitiesMarquee() {
    const items = [...capabilities, ...capabilities]
    return (
        <section className="border-y border-border bg-surface/40 py-5 overflow-hidden">
            <div className="relative flex whitespace-nowrap">
                <div className="flex shrink-0 animate-marquee items-center">
                    {items.map((c, i) => (
                        <span key={i} className="mx-6 flex items-center gap-6 font-label text-xs uppercase tracking-[0.2em] text-muted">
                            {c}
                            <span className="text-accent">✦</span>
                        </span>
                    ))}
                </div>
                <div className="flex shrink-0 animate-marquee items-center" aria-hidden>
                    {items.map((c, i) => (
                        <span key={i} className="mx-6 flex items-center gap-6 font-label text-xs uppercase tracking-[0.2em] text-muted">
                            {c}
                            <span className="text-accent">✦</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
