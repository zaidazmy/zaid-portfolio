'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

import { Plus, Edit, Trash2 } from 'lucide-react'
import { getAllProjectsAdmin, deleteProject, toggleProjectPublished } from '@/lib/queries/admin/projects'
import type { Project } from '@/types'

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadProjects()
    }, [])

    async function loadProjects() {
        const data = await getAllProjectsAdmin()
        setProjects(data)
        setLoading(false)
    }

    async function handleDelete(id: string) {
        if (!confirm('Delete this project?')) return
        await deleteProject(id)
        setProjects(projects.filter((p) => p.id !== id))
    }

    async function handleTogglePublished(id: string, published: boolean) {
        await toggleProjectPublished(id, !published)
        setProjects(projects.map((p) => p.id === id ? { ...p, published: !published } : p))
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="font-display text-4xl text-text">Portfolio</h1>
                <Link href="/admin/projects/new" className="flex items-center gap-2 bg-accent text-black px-4 py-2 font-label uppercase tracking-wider text-xs hover:bg-accent/90">
                    <Plus className="w-4 h-4" /> New Project
                </Link>
            </div>

            {loading ? (
                <div className="space-y-3">{[1, 2, 3].map(i => <div key={i} className="skeleton h-16 w-full" />)}</div>
            ) : projects.length === 0 ? (
                <p className="text-muted font-body text-sm py-12 text-center">No projects yet.</p>
            ) : (
                <div className="space-y-2">
                    {projects.map((project) => (
                        <div key={project.id} className="flex items-center gap-4 bg-surface border border-border p-4">
                            <div className="w-16 h-12 bg-surface-2 flex-shrink-0 flex items-center justify-center">
                                <span className="font-label text-[10px] text-muted">IMG</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-body text-sm text-text truncate">{project.title}</h3>
                                <div className="flex gap-2 mt-1">
                                    {project.category.map(c => <span key={c} className="font-label text-[9px] uppercase text-muted bg-surface-2 px-1.5 py-0.5">{c}</span>)}
                                </div>
                            </div>
                            <button
                                onClick={() => handleTogglePublished(project.id, project.published)}
                                className={`px-3 py-1 font-label text-[10px] uppercase tracking-wider ${project.published ? 'bg-green-400/20 text-green-400' : 'bg-surface-2 text-muted'}`}
                            >
                                {project.published ? 'Published' : 'Draft'}
                            </button>
                            <Link href={`/admin/projects/${project.id}`} className="text-muted hover:text-accent"><Edit className="w-4 h-4" /></Link>
                            <button onClick={() => handleDelete(project.id)} className="text-muted hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
