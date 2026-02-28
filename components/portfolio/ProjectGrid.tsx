'use client'

import { useState, useMemo } from 'react'
import { CategoryFilter } from './CategoryFilter'
import { ProjectCard } from './ProjectCard'
import type { Project } from '@/types'

interface ProjectGridProps {
    projects: Project[]
}

export function ProjectGrid({ projects }: ProjectGridProps) {
    const [activeCategory, setActiveCategory] = useState('all')

    const categories = useMemo(() => {
        const cats = new Set<string>()
        projects.forEach((p) => p.category.forEach((c) => cats.add(c)))
        return Array.from(cats)
    }, [projects])

    const counts = useMemo(() => {
        const c: Record<string, number> = {}
        projects.forEach((p) => p.category.forEach((cat) => { c[cat] = (c[cat] || 0) + 1 }))
        return c
    }, [projects])

    const filtered = useMemo(() => {
        if (activeCategory === 'all') return projects
        return projects.filter((p) => p.category.includes(activeCategory))
    }, [projects, activeCategory])

    return (
        <div>
            {categories.length > 0 && (
                <CategoryFilter
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    counts={counts}
                />
            )}

            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="font-heading text-2xl text-muted mb-2">No projects yet</p>
                    <p className="font-body text-sm text-muted">Check back soon for new work.</p>
                </div>
            )}
        </div>
    )
}
