import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { CaseVisual } from './CaseVisual'
import type { CaseStudy } from '@/lib/content/case-studies'
import { cn } from '@/lib/utils'

export function CaseCard({ study, large = false }: { study: CaseStudy; large?: boolean }) {
    return (
        <Link
            href={`/case-studies/${study.slug}`}
            className={cn(
                'card-hover group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface',
                large && 'md:col-span-2'
            )}
        >
            <div className={cn('relative p-4', large ? 'h-72 sm:h-80' : 'h-56')}>
                {study.cover ? (
                    <div className="relative h-full w-full overflow-hidden rounded-xl border border-border bg-surface-2">
                        <Image
                            src={study.cover}
                            alt={`${study.title} — preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, 600px"
                            className={cn(
                                'transition-transform duration-500 group-hover:scale-[1.03]',
                                study.coverPortrait && !study.coverWide ? 'object-cover object-top' : 'object-cover object-center'
                            )}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 to-transparent" />
                    </div>
                ) : (
                    <CaseVisual visual={study.visual} accent={study.accent} title={study.title} caption={study.visualCaption} className="h-full" />
                )}
                {study.flagship && (
                    <span className="absolute left-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-bg/80 px-2.5 py-1 font-label text-[9px] uppercase tracking-widest text-accent backdrop-blur">
                        ★ Flagship
                    </span>
                )}
                <span className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full bg-bg/80 px-2.5 py-1 font-label text-[9px] uppercase tracking-widest backdrop-blur"
                      style={{ color: study.status === 'In progress' ? '#E7C89B' : study.accent }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: study.status === 'In progress' ? '#E7C89B' : study.accent }} />
                    {study.status}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-6 pt-3">
                <div className="mb-2 flex items-center gap-2">
                    <span className="font-label text-[10px] uppercase tracking-[0.16em] text-faint">
                        {study.categories[0]}
                    </span>
                    <span className="text-border">·</span>
                    <span className="font-label text-[10px] uppercase tracking-[0.16em] text-faint">{study.year}</span>
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold tracking-tight text-text transition-colors group-hover:text-accent">
                    {study.title}
                </h3>
                <p className="mb-5 flex-1 font-body text-sm leading-relaxed text-muted line-clamp-2">
                    {study.tagline}
                </p>
                <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                        {study.stack.slice(0, 3).map((s) => (
                            <span key={s} className="rounded-full border border-border px-2 py-0.5 font-label text-[9px] uppercase tracking-wider text-faint">
                                {s}
                            </span>
                        ))}
                    </div>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                        <ArrowUpRight className="h-4 w-4" />
                    </span>
                </div>
            </div>
        </Link>
    )
}
