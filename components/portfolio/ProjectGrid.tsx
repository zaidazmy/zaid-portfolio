'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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

    const featured = filtered.filter((p) => p.featured)
    const regular = filtered.filter((p) => !p.featured)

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

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                >
                    {filtered.length > 0 ? (
                        <>
                            {/* Featured hero cards */}
                            {featured.length > 0 && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                    {featured.map((project, i) => (
                                        <ProjectCard key={project.id} project={project} index={i} variant="featured" />
                                    ))}
                                </div>
                            )}

                            {/* Masonry grid for regular projects */}
                            {regular.length > 0 && (
                                <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
                                    {regular.map((project, i) => (
                                        <div key={project.id} className="break-inside-avoid">
                                            <ProjectCard project={project} index={i} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-20">
                            <p className="font-heading text-2xl text-muted mb-2">No projects yet</p>
                            <p className="font-body text-sm text-muted">Check back soon for new work.</p>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
