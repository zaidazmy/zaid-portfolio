'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

interface DashboardStats {
    totalProjects: number
    publishedProjects: number
    draftProjects: number
    totalPosts: number
    publishedPosts: number
    messages: number
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        async function loadStats() {
            try {
                setError('')
                const supabase = createClient()

                const [projects, posts, msgs] = await Promise.all([
                    supabase.from('projects').select('id, published'),
                    supabase.from('blog_posts').select('id, published'),
                    supabase.from('contact_submissions').select('id, read'),
                ])

                if (projects.error) throw projects.error
                if (posts.error) throw posts.error
                if (msgs.error) throw msgs.error

                const projectList = projects.data || []
                const postList = posts.data || []
                const msgList = msgs.data || []

                setStats({
                    totalProjects: projectList.length,
                    publishedProjects: projectList.filter(p => p.published).length,
                    draftProjects: projectList.filter(p => !p.published).length,
                    totalPosts: postList.length,
                    publishedPosts: postList.filter(p => p.published).length,
                    messages: msgList.filter(m => !m.read).length,
                })
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Could not load dashboard stats.')
            } finally {
                setLoading(false)
            }
        }
        loadStats()
    }, [])

    const statCards = stats ? [
        { label: 'Total Projects', value: stats.totalProjects },
        { label: 'Published', value: stats.publishedProjects },
        { label: 'Drafts', value: stats.draftProjects },
        { label: 'Blog Posts', value: stats.totalPosts },
        { label: 'Published Posts', value: stats.publishedPosts },
        { label: 'Unread Messages', value: stats.messages },
    ] : Array(6).fill({ label: '—', value: '—' })

    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">Dashboard</h1>

            {error && (
                <div className="border border-red-400/30 bg-red-400/10 px-4 py-3 font-body text-sm text-red-300 mb-6">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-6 h-6 animate-spin text-accent" />
                </div>
            ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
                    {statCards.map((stat) => (
                        <div key={stat.label} className="bg-surface border border-border p-6">
                            <p className="font-label text-[10px] uppercase tracking-wider text-muted mb-2">{stat.label}</p>
                            <p className="font-display text-3xl text-text">{stat.value}</p>
                        </div>
                    ))}
                </div>
            )}

            <h2 className="font-heading text-xl text-text mb-4">Quick Actions</h2>
            <div className="flex gap-4 flex-wrap">
                <Link
                    href="/admin/projects/new"
                    className="flex items-center gap-2 bg-accent text-black px-6 py-3 font-label uppercase tracking-wider text-sm hover:bg-accent/90 transition-colors"
                >
                    <Plus className="w-4 h-4" /> New Project
                </Link>
                <Link
                    href="/admin/blog/new"
                    className="flex items-center gap-2 bg-surface border border-accent text-accent px-6 py-3 font-label uppercase tracking-wider text-sm hover:bg-accent/10 transition-colors"
                >
                    <Plus className="w-4 h-4" /> New Post
                </Link>
            </div>
        </div>
    )
}
