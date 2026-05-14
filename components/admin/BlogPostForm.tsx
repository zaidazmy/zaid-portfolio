'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, X } from 'lucide-react'
import { ImageUploader } from './ImageUploader'
import { RichEditor } from './RichEditor'
import { generateSlug, calculateReadingTime } from '@/lib/utils'
import { createPost, updatePost } from '@/lib/queries/admin/blog_posts'
import type { BlogPost } from '@/types'

const schema = z.object({
    title: z.string().min(1, 'Title is required'),
    slug: z.string().min(1),
    excerpt: z.string().max(160, 'Max 160 characters').optional(),
    category: z.string().optional(),
    featured: z.boolean(),
    published: z.boolean(),
})

interface BlogPostFormProps {
    post?: BlogPost
}

export function BlogPostForm({ post }: BlogPostFormProps) {
    const router = useRouter()
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [coverUrl, setCoverUrl] = useState(post?.cover_url || '')
    const [tags, setTags] = useState<string[]>(post?.tags || [])
    const [content, setContent] = useState(post?.content || '')
    const [tagInput, setTagInput] = useState('')

    const { register, handleSubmit, setValue, control, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            title: post?.title || '',
            slug: post?.slug || '',
            excerpt: post?.excerpt || '',
            category: post?.category || '',
            featured: post?.featured || false,
            published: post?.published || false,
        },
    })

    const excerpt = useWatch({ control, name: 'excerpt' }) || ''
    const readingTime = content ? calculateReadingTime(content) : 0

    const onSubmit = async (data: z.infer<typeof schema>) => {
        setSaving(true)
        setError('')
        try {
            const payload: Partial<BlogPost> = {
                ...data,
                cover_url: coverUrl,
                tags,
                content,
                reading_time: readingTime,
            }

            if (data.published && !post?.published_at) {
                payload.published_at = new Date().toISOString()
            }

            if (post) {
                await updatePost(post.id, payload)
            } else {
                await createPost(payload)
            }
            router.push('/admin/blog')
            router.refresh()
        } catch (err) {
            console.error(err)
            setError(err instanceof Error ? err.message : 'Could not save this post. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-3xl">
            {/* Title + Slug */}
            <div className="space-y-4">
                <div>
                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Title</label>
                    <input
                        {...register('title')}
                        onChange={(e) => {
                            register('title').onChange(e)
                            if (!post) setValue('slug', generateSlug(e.target.value))
                        }}
                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent"
                    />
                    {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title.message}</p>}
                </div>
                <div>
                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Slug</label>
                    <input
                        {...register('slug')}
                        className="w-full bg-surface border border-border px-4 py-3 font-body text-xs text-muted focus:outline-none focus:border-accent"
                    />
                </div>
            </div>

            {/* Excerpt */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">
                    Excerpt <span className="text-muted/60">({excerpt.length}/160)</span>
                </label>
                <textarea
                    {...register('excerpt')}
                    rows={3}
                    className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent resize-none"
                    placeholder="Brief summary of the post..."
                />
                {errors.excerpt && <p className="text-xs text-red-400 mt-1">{errors.excerpt.message}</p>}
            </div>

            {/* Cover */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Cover Image</label>
                <ImageUploader bucket="blog-images" onUpload={setCoverUrl} currentUrl={coverUrl} />
            </div>

            {/* Category */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Category</label>
                <input
                    {...register('category')}
                    className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent"
                    placeholder="e.g. design, marketing, strategy"
                />
            </div>

            {/* Tags */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {tags.map((t) => (
                        <span key={t} className="bg-surface-2 text-muted px-2 py-1 text-xs flex items-center gap-1">
                            {t} <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))}><X className="w-3 h-3" /></button>
                        </span>
                    ))}
                </div>
                <input
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (tagInput.trim()) { setTags([...tags, tagInput.trim()]); setTagInput('') } } }}
                    placeholder="Type and press Enter"
                    className="w-full bg-surface border border-border px-4 py-2 font-body text-sm text-text focus:outline-none focus:border-accent"
                />
            </div>

            {/* Content */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Content</label>
                <RichEditor initialContent={content} onChange={setContent} minHeight="500px" />
                <p className="font-label text-[10px] text-muted mt-2">
                    Estimated reading time: {readingTime} min
                </p>
            </div>

            {/* Toggles */}
            <div className="flex gap-8">
                <label className="flex items-center gap-2">
                    <input type="checkbox" {...register('featured')} className="accent-accent" />
                    <span className="font-body text-sm text-text">Featured</span>
                </label>
                <label className="flex items-center gap-2">
                    <input type="checkbox" {...register('published')} className="accent-accent" />
                    <span className="font-body text-sm text-text">Published</span>
                </label>
            </div>

            {/* Submit */}
            {error && (
                <div className="border border-red-400/30 bg-red-400/10 px-4 py-3 font-body text-sm text-red-300">
                    {error}
                </div>
            )}
            <div className="flex gap-4">
                <button
                    type="submit"
                    disabled={saving}
                    className="bg-accent text-black px-6 py-3 font-label uppercase tracking-wider text-sm hover:bg-accent/90 disabled:opacity-50 flex items-center gap-2"
                >
                    {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                    {post ? 'Save Changes' : 'Create Post'}
                </button>
            </div>
        </form>
    )
}
