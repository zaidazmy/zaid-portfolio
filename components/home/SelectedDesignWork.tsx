import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { getAllProjects } from '@/lib/queries/projects'
import { ProjectCard } from '@/components/portfolio/ProjectCard'

export async function SelectedDesignWork() {
    const projects = (await getAllProjects()).slice(0, 6)
    if (projects.length === 0) return null

    return (
        <section className="border-t border-border py-24 md:py-32">
            <div className="mx-auto max-w-content px-6">
                <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <Reveal>
                            <span className="section-label mb-5">04 / Design &amp; UX</span>
                        </Reveal>
                        <Reveal delay={0.05}>
                            <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight text-text md:text-5xl">
                                Eleven years of{' '}
                                <span className="font-heading font-normal italic text-accent">brand &amp; UI/UX</span> work
                            </h2>
                        </Reveal>
                    </div>
                    <Reveal delay={0.1}>
                        <Link
                            href="/portfolio"
                            className="inline-flex items-center gap-2 whitespace-nowrap font-label text-xs uppercase tracking-wider text-muted transition-colors hover:text-accent"
                        >
                            View full portfolio <ArrowUpRight className="h-4 w-4" />
                        </Link>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
