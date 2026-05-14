import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getCategories, getCategoryBySlug } from '@/lib/queries/blog_categories'
import { getPostsByCategory } from '@/lib/queries/blog_posts'
import { PostCard } from '@/components/blog/PostCard'

export async function generateStaticParams() {
    const categories = await getCategories()
    return categories.map((c) => ({ category: c.slug }))
}

type CategoryRouteProps = {
    params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: CategoryRouteProps): Promise<Metadata> {
    const { category: slug } = await params
    const category = await getCategoryBySlug(slug)
    return {
        title: category ? `${category.name} — Blog` : 'Category',
        description: category?.description || `Posts in ${slug}`,
    }
}

export default async function CategoryPage({ params }: CategoryRouteProps) {
    const { category: slug } = await params
    const category = await getCategoryBySlug(slug)
    if (!category) notFound()

    const posts = await getPostsByCategory(slug)

    return (
        <div className="pt-24">
            <section className="max-w-7xl mx-auto px-6 py-16 border-b border-border">
                <Link
                    href="/blog"
                    className="font-label text-xs uppercase tracking-wider text-accent hover:text-accent/80 transition-colors mb-4 inline-block"
                >
                    ← All Posts
                </Link>
                <h1 className="font-display text-6xl md:text-8xl text-text mb-4">{category.name}</h1>
                {category.description && (
                    <p className="font-body text-sm text-muted max-w-xl">{category.description}</p>
                )}
                <p className="font-label text-[11px] uppercase tracking-wider text-muted mt-4">
                    {category.post_count} {category.post_count === 1 ? 'post' : 'posts'}
                </p>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16">
                {posts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map((post, i) => (
                            <PostCard key={post.id} post={post} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="font-heading text-2xl text-muted mb-2">No posts in this category yet</p>
                        <Link
                            href="/blog"
                            className="font-label text-sm uppercase tracking-wider text-accent"
                        >
                            ← Back to Blog
                        </Link>
                    </div>
                )}
            </section>
        </div>
    )
}
