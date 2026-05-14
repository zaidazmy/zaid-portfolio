import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/queries/blog_posts'
import { getCategories } from '@/lib/queries/blog_categories'
import { getSettings } from '@/lib/queries/settings'
import { PostGrid } from '@/components/blog/PostGrid'

export const revalidate = 60

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Ideas on branding, design, marketing, and the creative process by Zaid Azmy.',
}

export default async function BlogPage() {
    const [posts, categories, settings] = await Promise.all([
        getAllPosts(),
        getCategories(),
        getSettings(),
    ])

    return (
        <div className="pt-24">
            <section className="max-w-7xl mx-auto px-6 py-16 border-b border-border">
                <h1 className="font-display text-6xl md:text-8xl text-text mb-4">
                    {settings.blog_headline || 'Blog'}
                </h1>
                <p className="font-body text-sm text-muted max-w-xl">
                    {settings.blog_subtext || 'Ideas on branding, design, marketing, and the creative process.'}
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                <PostGrid posts={posts} categories={categories} />
            </section>
        </div>
    )
}
