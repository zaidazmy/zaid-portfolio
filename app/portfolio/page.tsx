import type { Metadata } from 'next'
import { getAllProjects } from '@/lib/queries/projects'
import { ProjectGrid } from '@/components/portfolio/ProjectGrid'

export const revalidate = 60

export const metadata: Metadata = {
    title: 'Portfolio',
    description: 'Explore the portfolio of Zaid Azmy — brand identities, UI/UX designs, campaigns, and creative direction.',
}

export default async function PortfolioPage() {
    const projects = await getAllProjects()

    return (
        <div className="pt-24">
            <section className="max-w-7xl mx-auto px-6 py-16 border-b border-border">
                <h1 className="font-display text-6xl md:text-8xl text-text mb-4">Work</h1>
                <p className="font-body text-sm text-muted max-w-xl">
                    {projects.length > 0
                        ? `A collection of ${projects.length} projects spanning brand design, UI/UX, digital marketing, and creative direction.`
                        : 'Projects coming soon. Check back for a growing collection of brand design, UI/UX, and creative direction work.'}
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <ProjectGrid projects={projects} />
            </section>
        </div>
    )
}
