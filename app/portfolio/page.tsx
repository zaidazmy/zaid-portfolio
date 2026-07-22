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
        <div className="pt-32">
            <section className="max-w-content mx-auto px-6 pb-10">
                <span className="section-label mb-6">Design portfolio</span>
                <h1 className="font-display text-5xl md:text-7xl font-semibold tracking-tight text-text mb-5">
                    Brand &amp; <span className="font-heading font-normal italic text-accent">UI/UX</span> work
                </h1>
                <p className="font-body text-base text-muted max-w-2xl">
                    {projects.length > 0
                        ? `A collection of ${projects.length} projects spanning brand identity, UI/UX, digital marketing and creative direction — the design foundation behind the case studies.`
                        : 'Brand identity, UI/UX and creative-direction work — the design foundation behind the case studies.'}
                </p>
            </section>

            <section className="max-w-content mx-auto px-6 py-12">
                <ProjectGrid projects={projects} />
            </section>
        </div>
    )
}
