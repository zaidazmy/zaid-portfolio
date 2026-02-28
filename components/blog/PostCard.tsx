'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { formatDateShort } from '@/lib/utils'
import type { BlogPost } from '@/types'

interface PostCardProps {
    post: BlogPost
    index?: number
    variant?: 'default' | 'featured'
}

export function PostCard({ post, index = 0, variant = 'default' }: PostCardProps) {
    if (variant === 'featured') {
        return (
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
            >
                <Link
                    href={`/blog/${post.slug}`}
                    className="group grid grid-cols-1 md:grid-cols-2 bg-surface border border-border overflow-hidden hover-glow transition-all duration-300"
                >
                    <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                        {post.cover_url ? (
                            <Image
                                src={post.cover_url}
                                alt={post.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-accent/10 to-surface-2 flex items-center justify-center">
                                <span className="font-display text-5xl text-accent/20">ZA</span>
                            </div>
                        )}
                        {post.category && (
                            <div className="absolute top-4 left-4">
                                <Badge variant="accent">{post.category}</Badge>
                            </div>
                        )}
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                        {post.category && (
                            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-muted mb-2">
                                {post.category}
                            </span>
                        )}
                        <h3 className="font-heading text-2xl text-text mb-3 group-hover:text-accent transition-colors">
                            {post.title}
                        </h3>
                        {post.excerpt && (
                            <p className="font-body text-sm text-muted line-clamp-3 mb-4">{post.excerpt}</p>
                        )}
                        <div className="flex items-center justify-between mt-auto">
                            <div className="flex items-center gap-3">
                                <div className="w-7 h-7 rounded-full bg-accent/20 flex items-center justify-center">
                                    <span className="font-label text-[9px] text-accent">ZA</span>
                                </div>
                                <div>
                                    <span className="font-body text-xs text-text">Zaid Azmy</span>
                                    {post.published_at && (
                                        <span className="font-label text-[10px] text-muted ml-2">
                                            {formatDateShort(post.published_at)}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                {post.reading_time && (
                                    <span className="font-label text-[10px] text-muted">
                                        {post.reading_time} min read
                                    </span>
                                )}
                                <span className="font-label text-[10px] text-muted">
                                    {post.views || 0} views
                                </span>
                            </div>
                        </div>
                    </div>
                </Link>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
        >
            <Link
                href={`/blog/${post.slug}`}
                className="group block bg-surface border border-border overflow-hidden hover:border-accent/30 transition-all duration-300"
            >
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    {post.cover_url ? (
                        <Image
                            src={post.cover_url}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-accent/10 to-surface-2 flex items-center justify-center">
                            <span className="font-display text-3xl text-accent/20">ZA</span>
                        </div>
                    )}
                    {post.category && (
                        <div className="absolute top-3 left-3">
                            <Badge variant="accent">{post.category}</Badge>
                        </div>
                    )}
                </div>

                <div className="p-5">
                    {post.category && (
                        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-muted">
                            {post.category}
                        </span>
                    )}
                    <h3 className="font-heading text-lg text-text mt-1 mb-2 group-hover:text-accent transition-colors">
                        {post.title}
                    </h3>
                    {post.excerpt && (
                        <p className="font-body text-xs text-muted line-clamp-2 mb-4">{post.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                                <span className="font-label text-[8px] text-accent">ZA</span>
                            </div>
                            <span className="font-body text-[11px] text-text">Zaid Azmy</span>
                            {post.published_at && (
                                <span className="font-label text-[10px] text-muted">
                                    · {formatDateShort(post.published_at)}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            {post.reading_time && (
                                <span className="font-label text-[10px] text-muted">
                                    {post.reading_time} min
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
