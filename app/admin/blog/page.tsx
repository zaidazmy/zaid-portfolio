'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { getAllPostsAdmin, deletePost, togglePostPublished } from '@/lib/queries/admin/blog_posts'
import { formatDateShort } from '@/lib/utils'
import type { BlogPost } from '@/types'

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => { loadPosts() }, [])

    async function loadPosts() {
        const data = await getAllPostsAdmin()
        setPosts(data)
        setLoading(false)
    }

    async function handleDelete(id: string) {
        if (!confirm('Delete this post?')) return
        await deletePost(id)
        setPosts(posts.filter((p) => p.id !== id))
    }

    async function handleToggle(id: string, published: boolean) {
        await togglePostPublished(id, !published)
        setPosts(posts.map((p) => p.id === id ? { ...p, published: !published } : p))
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="font-display text-4xl text-text">Blog Posts</h1>
                <Link href="/admin/blog/new" className="flex items-center gap-2 bg-accent text-black px-4 py-2 font-label uppercase tracking-wider text-xs hover:bg-accent/90">
                    <Plus className="w-4 h-4" /> New Post
                </Link>
            </div>

            {loading ? (
                <div className="space-y-3">{[1, 2, 3].map(i => <div key={i} className="skeleton h-16 w-full" />)}</div>
            ) : posts.length === 0 ? (
                <p className="text-muted font-body text-sm py-12 text-center">No blog posts yet.</p>
            ) : (
                <div className="space-y-2">
                    {posts.map((post) => (
                        <div key={post.id} className="flex items-center gap-4 bg-surface border border-border p-4">
                            <div className="flex-1 min-w-0">
                                <h3 className="font-body text-sm text-text truncate">{post.title}</h3>
                                <div className="flex items-center gap-3 mt-1">
                                    {post.category && <span className="font-label text-[9px] uppercase text-muted bg-surface-2 px-1.5 py-0.5">{post.category}</span>}
                                    {post.reading_time && <span className="font-label text-[9px] text-muted">{post.reading_time} min</span>}
                                    <span className="font-label text-[9px] text-muted">{post.views || 0} views</span>
                                    {post.published_at && <span className="font-label text-[9px] text-muted">{formatDateShort(post.published_at)}</span>}
                                </div>
                            </div>
                            <button
                                onClick={() => handleToggle(post.id, post.published)}
                                className={`px-3 py-1 font-label text-[10px] uppercase tracking-wider ${post.published ? 'bg-green-400/20 text-green-400' : 'bg-surface-2 text-muted'}`}
                            >
                                {post.published ? 'Published' : 'Draft'}
                            </button>
                            <Link href={`/admin/blog/${post.id}`} className="text-muted hover:text-accent"><Edit className="w-4 h-4" /></Link>
                            <button onClick={() => handleDelete(post.id)} className="text-muted hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
