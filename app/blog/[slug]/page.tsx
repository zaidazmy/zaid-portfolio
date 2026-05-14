import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getPostBySlug, getAllPostSlugs, getAdjacentPosts } from '@/lib/queries/blog_posts'
import { PostHeader } from '@/components/blog/PostHeader'
import { PostBody } from '@/components/blog/PostBody'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { RelatedPosts } from '@/components/blog/RelatedPosts'
import { CtaSection } from '@/components/home/CtaSection'
import { BlogViewTracker } from './BlogViewTracker'

export const revalidate = 60

export async function generateStaticParams() {
    const slugs = await getAllPostSlugs()
    return slugs.map(({ slug }) => ({ slug }))
}

type BlogPostRouteProps = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogPostRouteProps): Promise<Metadata> {
    const { slug } = await params
    const post = await getPostBySlug(slug)
    if (!post) return { title: 'Post Not Found' }
    return {
        title: post.title,
        description: post.excerpt || `${post.title} — by Zaid Azmy`,
        openGraph: {
            images: post.cover_url ? [post.cover_url] : [],
            type: 'article',
        },
    }
}

export default async function BlogPostPage({ params }: BlogPostRouteProps) {
    const { slug } = await params
    const post = await getPostBySlug(slug)
    if (!post) notFound()

    const adjacent = post.published_at ? await getAdjacentPosts(post.published_at) : { prev: null, next: null }

    return (
        <div className="pt-16">
            <BlogViewTracker slug={slug} />

            <PostHeader post={post} />

            {/* Content Area */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-12">
                    {/* Main Content */}
                    <div>
                        <PostBody content={post.content || ''} />

                        {/* Share */}
                        <div className="mt-12 pt-8 border-t border-border">
                            <ShareButtons title={post.title} slug={post.slug} />
                        </div>
                    </div>

                    {/* TOC Sidebar */}
                    <div className="hidden lg:block">
                        <TableOfContents content={post.content || ''} />
                    </div>
                </div>

                {/* Divider */}
                <hr className="border-border my-16" />

                {/* Related Posts */}
                <RelatedPosts postId={post.id} category={post.category} />

                {/* Divider */}
                <hr className="border-border my-16" />

                {/* Navigation */}
                <div className="flex items-center justify-between py-8">
                    {adjacent.prev ? (
                        <Link
                            href={`/blog/${adjacent.prev.slug}`}
                            className="flex items-center gap-2 font-label text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" /> {adjacent.prev.title}
                        </Link>
                    ) : <div />}
                    {adjacent.next ? (
                        <Link
                            href={`/blog/${adjacent.next.slug}`}
                            className="flex items-center gap-2 font-label text-xs uppercase tracking-wider text-muted hover:text-accent transition-colors"
                        >
                            {adjacent.next.title} <ArrowRight className="w-4 h-4" />
                        </Link>
                    ) : <div />}
                </div>
            </div>

            <CtaSection />
        </div>
    )
}
