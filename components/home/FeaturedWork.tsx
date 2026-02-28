import Link from 'next/link'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { getFeaturedProjects } from '@/lib/queries/projects'
import { ProjectCard } from '@/components/portfolio/ProjectCard'

export async function FeaturedWork() {
    const projects = await getFeaturedProjects()

    return (
        <section className="py-24 md:py-32">
            <div className="max-w-7xl mx-auto px-6">
                <SectionLabel number="01" text="SELECTED WORK" />
                <h2 className="font-heading text-4xl md:text-5xl text-text mt-4 mb-12">
                    Work That Speaks
                </h2>

                {projects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, i) => (
                            <ProjectCard key={project.id} project={project} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="bg-surface border border-border p-0 overflow-hidden">
                                <div className="skeleton w-full" style={{ aspectRatio: '16/9' }} />
                                <div className="p-6 space-y-3">
                                    <div className="skeleton h-4 w-1/3" />
                                    <div className="skeleton h-6 w-2/3" />
                                    <div className="skeleton h-4 w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-12 text-center">
                    <Link
                        href="/portfolio"
                        className="font-label text-sm uppercase tracking-[0.2em] text-accent hover:text-accent/80 transition-colors"
                    >
                        View All Work →
                    </Link>
                </div>
            </div>
        </section>
    )
}
