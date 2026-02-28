import { SectionLabel } from '@/components/ui/SectionLabel'
import { PostCard } from './PostCard'
import { getRelatedPosts } from '@/lib/queries/blog_posts'

interface RelatedPostsProps {
    postId: string
    category?: string
}

export async function RelatedPosts({ postId, category }: RelatedPostsProps) {
    const posts = await getRelatedPosts(postId, category, 3)

    if (posts.length === 0) return null

    return (
        <section className="py-16">
            <SectionLabel number="—" text="MORE FROM THE BLOG" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {posts.map((post, i) => (
                    <PostCard key={post.id} post={post} index={i} />
                ))}
            </div>
        </section>
    )
}
