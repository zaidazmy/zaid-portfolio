import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { profile } from '@/lib/content/site'

const facts: [string, string][] = [
    ['Currently', 'Design & Communications Lead, national non-profit — contract to Feb 2027'],
    ['Available', 'Roles from March 2027 · freelance now'],
    ['Lanes', 'UI / product · instructional design · brand'],
    ['Where', 'Colombo or fully remote — based in Mawanella, Sri Lanka'],
    ['Education', 'Pearson BTEC HND, Computer Software Engineering'],
    ['Languages', 'English and Tamil; working Sinhala'],
]

export function AboutTeaser() {
    return (
        <section className="border-t border-border py-24 md:py-32">
            <div className="mx-auto max-w-content px-6">
                <Reveal>
                    <span className="section-label mb-10">08 / About</span>
                </Reveal>

                <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[300px_1fr] md:gap-16">
                    <Reveal>
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border">
                            <Image
                                src="/images/profile.png"
                                alt={profile.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 300px"
                                className="object-cover"
                            />
                        </div>
                    </Reveal>

                    <div>
                        <Reveal delay={0.05}>
                            <p className="max-w-2xl font-heading text-xl italic leading-relaxed text-text md:text-2xl">
                                &ldquo;What I do that most designers don&apos;t: I build the content as well as
                                the container.&rdquo;
                            </p>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <ul className="mt-9 space-y-0">
                                {facts.map(([label, value]) => (
                                    <li
                                        key={label}
                                        className="flex flex-col gap-1 border-b border-border py-3.5 sm:flex-row sm:gap-5"
                                    >
                                        <span className="w-28 shrink-0 pt-0.5 font-label text-[10px] uppercase tracking-[0.18em] text-accent">
                                            {label}
                                        </span>
                                        <span className="font-body text-sm text-text">{value}</span>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <Link
                                href="/about"
                                className="mt-8 inline-flex items-center gap-2 font-label text-xs uppercase tracking-wider text-accent transition-colors hover:text-accent/80"
                            >
                                Read the full background <ArrowUpRight className="h-4 w-4" />
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    )
}
