import Image from 'next/image'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import type { BlogPost } from '@/types'

interface PostHeaderProps {
    post: BlogPost
}

export function PostHeader({ post }: PostHeaderProps) {
    return (
        <header className="mb-12">
            {/* Cover Image */}
            {post.cover_url ? (
                <div className="relative w-full mb-8 overflow-hidden" style={{ height: '55vh', minHeight: '300px' }}>
                    <Image
                        src={post.cover_url}
                        alt={post.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
                </div>
            ) : (
                <div className="relative w-full mb-8 bg-gradient-to-br from-accent/10 to-surface-2 flex items-center justify-center" style={{ height: '35vh', minHeight: '200px' }}>
                    <span className="font-display text-8xl text-accent/10">ZA</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
                </div>
            )}

            <div className="max-w-3xl mx-auto px-6">
                {/* Title */}
                <h1 className="font-display text-4xl md:text-6xl text-text mb-4">{post.title}</h1>

                {/* Excerpt */}
                {post.excerpt && (
                    <p className="font-heading text-lg md:text-xl italic text-muted mb-6">
                        {post.excerpt}
                    </p>
                )}

                {/* Meta Row */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                    {post.category && <Badge variant="accent">{post.category}</Badge>}
                    {post.published_at && (
                        <span className="font-label text-[11px] text-muted">{formatDate(post.published_at)}</span>
                    )}
                    {post.reading_time && (
                        <span className="font-label text-[11px] text-muted">{post.reading_time} min read</span>
                    )}
                    <span className="font-label text-[11px] text-muted">{post.views || 0} views</span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pb-8 border-b border-border">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <span className="font-label text-xs text-accent">ZA</span>
                    </div>
                    <div>
                        <p className="font-body text-sm text-text">Zaid Azmy</p>
                        <p className="font-label text-[10px] text-muted uppercase tracking-wider">
                            Creative Strategist
                        </p>
                    </div>
                </div>
            </div>
        </header>
    )
}
