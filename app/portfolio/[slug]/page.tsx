import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { getProjectBySlug, getAllProjectSlugs, getAdjacentProjects } from '@/lib/queries/projects'
import { ProjectGallery } from '@/components/portfolio/ProjectGallery'
import { Badge } from '@/components/ui/Badge'

export const revalidate = 60

export async function generateStaticParams() {
    const slugs = await getAllProjectSlugs()
    return slugs.map(({ slug }) => ({ slug }))
}

type ProjectRouteProps = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProjectRouteProps): Promise<Metadata> {
    const { slug } = await params
    const project = await getProjectBySlug(slug)
    if (!project) return { title: 'Project Not Found' }
    return {
        title: project.title,
        description: project.tagline || `${project.title} — a project by Zaid Azmy`,
        openGraph: {
            images: project.cover_url ? [project.cover_url] : [],
        },
    }
}

export default async function ProjectDetailPage({ params }: ProjectRouteProps) {
    const { slug } = await params

    let project
    try {
        project = await getProjectBySlug(slug)
    } catch (err) {
        console.error('[PROJECT_DETAIL] getProjectBySlug failed:', err)
        notFound()
    }
    if (!project) notFound()

    let adjacent: { prev: { slug: string; title: string } | null; next: { slug: string; title: string } | null } = { prev: null, next: null }
    try {
        adjacent = await getAdjacentProjects(project.sort_order)
    } catch (err) {
        console.error('[PROJECT_DETAIL] getAdjacentProjects failed:', err)
    }
    const { prev, next } = adjacent

    return (
        <div className="pt-16">
            {/* Full-bleed Hero Cover */}
            <section className="relative w-full overflow-hidden" style={{ height: 'clamp(300px, 55vh, 600px)' }}>
                {project.cover_url ? (
                    <Image
                        src={project.cover_url}
                        alt={project.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-accent/10 via-surface to-bg flex items-center justify-center">
                        <span className="font-display text-[12rem] text-accent/5">{project.title.charAt(0)}</span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
            </section>

            {/* Project Info — Behance-style */}
            <div className="max-w-5xl mx-auto px-6 -mt-28 relative z-10">
                {/* Title + Tagline */}
                <div className="mb-10">
                    <h1 className="font-display text-5xl md:text-7xl text-text mb-3">{project.title}</h1>
                    {project.tagline && (
                        <p className="font-heading text-xl md:text-2xl italic text-muted">{project.tagline}</p>
                    )}
                </div>

                {/* Metadata Bar */}
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5 border-y border-accent/20 mb-12">
                    {project.client && (
                        <div>
                            <span className="font-label text-[9px] uppercase tracking-widest text-muted block mb-0.5">Client</span>
                            <span className="font-body text-sm text-text">{project.client}</span>
                        </div>
                    )}
                    {project.year && (
                        <div>
                            <span className="font-label text-[9px] uppercase tracking-widest text-muted block mb-0.5">Year</span>
                            <span className="font-body text-sm text-text">{project.year}</span>
                        </div>
                    )}
                    {project.format && (
                        <div>
                            <span className="font-label text-[9px] uppercase tracking-widest text-muted block mb-0.5">Format</span>
                            <span className="font-body text-sm text-text capitalize">{project.format.replace('-', ' ')}</span>
                        </div>
                    )}
                    {project.category && project.category.length > 0 && (
                        <div>
                            <span className="font-label text-[9px] uppercase tracking-widest text-muted block mb-0.5">Category</span>
                            <div className="flex gap-1.5 mt-0.5">
                                {project.category.map((cat) => (
                                    <Badge key={cat} variant="accent">{cat}</Badge>
                                ))}
                            </div>
                        </div>
                    )}
                    {project.live_url && (
                        <div className="ml-auto">
                            <a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-label text-xs uppercase tracking-wider text-accent hover:text-accent/80 transition-colors"
                            >
                                View Live <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    )}
                </div>

                {/* Description */}
                {project.description && (
                    <div
                        className="prose mb-16"
                        dangerouslySetInnerHTML={{ __html: project.description }}
                    />
                )}
            </div>

            {/* Gallery — Full-width for Behance feel */}
            {project.images && project.images.length > 0 && (
                <div className="max-w-6xl mx-auto px-4 mb-16">
                    <ProjectGallery
                        images={project.images}
                        title={project.title}
                        format={project.format}
                    />
                </div>
            )}

            {/* Tags + Navigation */}
            <div className="max-w-5xl mx-auto px-6">
                {/* Tags */}
                {project.tags && project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-border">
                        {project.tags.map((tag) => (
                            <Badge key={tag}>{tag}</Badge>
                        ))}
                    </div>
                )}

                {/* Prev/Next Navigation */}
                <div className="flex items-center justify-between py-8 border-t border-border">
                    {prev ? (
                        <Link
                            href={`/portfolio/${prev.slug}`}
                            className="flex items-center gap-2 font-label text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> {prev.title}
                        </Link>
                    ) : <div />}
                    {next ? (
                        <Link
                            href={`/portfolio/${next.slug}`}
                            className="flex items-center gap-2 font-label text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors group"
                        >
                            {next.title} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    ) : <div />}
                </div>

                {/* Back to Work */}
                <div className="text-center py-8 mb-8">
                    <Link
                        href="/portfolio"
                        className="font-label text-sm uppercase tracking-[0.2em] text-accent hover:text-accent/80 transition-colors"
                    >
                        ← Back to Work
                    </Link>
                </div>
            </div>
        </div>
    )
}
