'use client'

import { useState, useMemo } from 'react'
import { BlogCategoryFilter } from './BlogCategoryFilter'
import { PostCard } from './PostCard'
import type { BlogPost, BlogCategory } from '@/types'

interface PostGridProps {
    posts: BlogPost[]
    categories: BlogCategory[]
}

export function PostGrid({ posts, categories }: PostGridProps) {
    const [activeCategory, setActiveCategory] = useState('all')

    const filtered = useMemo(() => {
        if (activeCategory === 'all') return posts
        return posts.filter((p) => p.category === activeCategory)
    }, [posts, activeCategory])

    return (
        <div>
            {categories.length > 0 && (
                <BlogCategoryFilter
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                />
            )}

            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((post, i) => (
                        <PostCard key={post.id} post={post} index={i} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="font-heading text-2xl text-muted mb-2">No posts yet</p>
                    <p className="font-body text-sm text-muted">Check back soon.</p>
                </div>
            )}
        </div>
    )
}
