import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { getCaseStudy } from '@/lib/content/case-studies'
import { hira } from '@/lib/content/site'

/**
 * The supporting material, kept deliberately small: internal systems as
 * evidence of range, and an independent side project shown in proportion to
 * what it actually is. Neither is a headline act, so neither gets a headline.
 */
export function SideNotes() {
    const tools = getCaseStudy('internal-tools')

    return (
        <section className="border-t border-border py-20 md:py-28">
            <div className="mx-auto max-w-content px-6">
                <Reveal>
                    <span className="section-label mb-10">05 / Also</span>
                </Reveal>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
                    {/* Internal tools & automation */}
                    {tools && (
                        <Reveal>
                            <Link
                                href={`/case-studies/${tools.slug}`}
                                className="card-hover group flex h-full flex-col rounded-2xl border border-border bg-surface p-7 md:p-9"
                            >
                                <div className="mb-3 flex items-center gap-2">
                                    <span className="font-label text-[10px] uppercase tracking-[0.16em] text-faint">
                                        {tools.kicker}
                                    </span>
                                    <span className="text-border">·</span>
                                    <span className="font-label text-[10px] uppercase tracking-[0.16em] text-faint">
                                        {tools.year}
                                    </span>
                                </div>
                                <h3 className="font-display text-2xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent md:text-3xl">
                                    {tools.title}
                                </h3>
                                <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-muted md:text-base">
                                    {tools.tagline}{' '}Form-and-script automation for recurring admin, a
                                    role-scoped member directory, an offline equipment-lending tool, and a
                                    grounded WhatsApp assistant that answers only from a business&apos;s own
                                    content.
                                </p>
                                <p className="mt-5 font-heading text-base italic text-text">
                                    &ldquo;I automate my own workload to make room for the design work.&rdquo;
                                </p>
                                <div className="mt-auto flex items-center justify-between pt-7">
                                    <div className="flex flex-wrap gap-1.5">
                                        {tools.stack.slice(0, 4).map((s) => (
                                            <span
                                                key={s}
                                                className="rounded-full border border-border px-2.5 py-1 font-label text-[9px] uppercase tracking-wider text-faint"
                                            >
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                                        <ArrowUpRight className="h-4 w-4" />
                                    </span>
                                </div>
                            </Link>
                        </Reveal>
                    )}

                    {/* Hira — one small card, in proportion */}
                    <Reveal delay={0.08}>
                        <div className="card-hover flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
                            <div className="mb-5 flex items-center gap-3">
                                <span className="relative h-10 w-10 overflow-hidden rounded-xl border border-border bg-[#FBF9F4]">
                                    <Image
                                        src="/images/cases/hira/mark.png"
                                        alt=""
                                        fill
                                        sizes="40px"
                                        className="object-contain p-1.5"
                                    />
                                </span>
                                <div>
                                    <h3 className="font-display text-lg font-semibold tracking-tight text-text">
                                        {hira.name}
                                    </h3>
                                    <p className="font-label text-[9px] uppercase tracking-[0.16em] text-faint">
                                        Independent brand project · part-time
                                    </p>
                                </div>
                            </div>
                            <p className="font-body text-sm leading-relaxed text-muted">
                                {hira.description}
                            </p>
                            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-7">
                                <Link
                                    href="/case-studies/hira"
                                    className="font-label text-[11px] uppercase tracking-wider text-text transition-colors hover:text-jade"
                                >
                                    The identity
                                </Link>
                                <a
                                    href={hira.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-label text-[11px] uppercase tracking-wider text-muted transition-colors hover:text-jade"
                                >
                                    hiracircle.com <ArrowUpRight className="h-3 w-3" />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
