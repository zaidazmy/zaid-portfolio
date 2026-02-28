import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getProjectBySlug, getAllProjectSlugs, getAdjacentProjects } from '@/lib/queries/projects'
import { ProjectHeader } from '@/components/portfolio/ProjectHeader'
import { ProjectMeta } from '@/components/portfolio/ProjectMeta'
import { ProjectGallery } from '@/components/portfolio/ProjectGallery'
import { Badge } from '@/components/ui/Badge'

export const revalidate = 60

export async function generateStaticParams() {
    const slugs = await getAllProjectSlugs()
    return slugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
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

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const project = await getProjectBySlug(slug)
    if (!project) notFound()

    const { prev, next } = await getAdjacentProjects(project.sort_order)

    return (
        <div className="pt-24">
            {/* Cover */}
            <section className="relative w-full overflow-hidden" style={{ height: '60vh', minHeight: '300px' }}>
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
                    <div className="w-full h-full bg-gradient-to-br from-accent/10 to-surface flex items-center justify-center">
                        <span className="font-display text-9xl text-accent/10">ZA</span>
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
            </section>

            <div className="max-w-4xl mx-auto px-6 -mt-32 relative z-10">
                <ProjectHeader title={project.title} tagline={project.tagline} />
                <ProjectMeta project={project} />

                {/* Description */}
                {project.description && (
                    <div
                        className="prose mb-16"
                        dangerouslySetInnerHTML={{ __html: project.description }}
                    />
                )}

                {/* Gallery */}
                {project.images.length > 0 && (
                    <div className="mb-16">
                        <ProjectGallery images={project.images} title={project.title} />
                    </div>
                )}

                {/* Tags */}
                {project.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-16 pb-16 border-b border-border">
                        {project.tags.map((tag) => (
                            <Badge key={tag}>{tag}</Badge>
                        ))}
                    </div>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between py-8 border-t border-border">
                    {prev ? (
                        <Link
                            href={`/portfolio/${prev.slug}`}
                            className="flex items-center gap-2 font-label text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" /> {prev.title}
                        </Link>
                    ) : <div />}
                    {next ? (
                        <Link
                            href={`/portfolio/${next.slug}`}
                            className="flex items-center gap-2 font-label text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors"
                        >
                            {next.title} <ArrowRight className="w-4 h-4" />
                        </Link>
                    ) : <div />}
                </div>

                {/* Back */}
                <div className="text-center py-8">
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
