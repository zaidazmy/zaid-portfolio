import Link from 'next/link'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { getFeaturedPosts } from '@/lib/queries/blog_posts'
import { PostCard } from '@/components/blog/PostCard'

export async function FeaturedPosts() {
    const posts = await getFeaturedPosts()

    if (posts.length === 0) return null

    return (
        <section className="py-24 md:py-32 border-t border-border">
            <div className="max-w-7xl mx-auto px-6">
                <SectionLabel number="02" text="FROM THE BLOG" />
                <h2 className="font-heading text-4xl md:text-5xl text-text mt-4 mb-12">
                    Thoughts & Perspectives
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post, i) => (
                        <PostCard key={post.id} post={post} index={i} />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        href="/blog"
                        className="font-label text-sm uppercase tracking-[0.2em] text-accent hover:text-accent/80 transition-colors"
                    >
                        Read All Posts →
                    </Link>
                </div>
            </div>
        </section>
    )
}
