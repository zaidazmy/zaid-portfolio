'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, X } from 'lucide-react'
import { ImageUploader } from './ImageUploader'
import { RichEditor } from './RichEditor'
import { generateSlug } from '@/lib/utils'
import { createProject, updateProject } from '@/lib/queries/admin/projects'
import type { Project } from '@/types'

const PROJECT_FORMATS = [
    { value: '', label: 'Default' },
    { value: 'logo', label: 'Logo Design' },
    { value: 'ux', label: 'UX/UI Design' },
    { value: 'social-media', label: 'Social Media' },
    { value: 'branding', label: 'Branding' },
    { value: 'campaign', label: 'Campaign' },
    { value: 'print', label: 'Print Design' },
]

const schema = z.object({
    title: z.string().min(1, 'Title is required'),
    slug: z.string().min(1),
    tagline: z.string().optional(),
    client: z.string().optional(),
    year: z.coerce.number().optional(),
    live_url: z.string().optional(),
    format: z.string().optional(),
    featured: z.boolean(),
    published: z.boolean(),
})

interface ProjectFormProps {
    project?: Project
}

export function ProjectForm({ project }: ProjectFormProps) {
    const router = useRouter()
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [coverUrl, setCoverUrl] = useState(project?.cover_url || '')
    const [images, setImages] = useState<string[]>(project?.images || [])
    const [categories, setCategories] = useState<string[]>(project?.category || [])
    const [tags, setTags] = useState<string[]>(project?.tags || [])
    const [description, setDescription] = useState(project?.description || '')
    const [tagInput, setTagInput] = useState('')
    const [catInput, setCatInput] = useState('')

    const { register, handleSubmit, setValue, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            title: project?.title || '',
            slug: project?.slug || '',
            tagline: project?.tagline || '',
            client: project?.client || '',
            year: project?.year || new Date().getFullYear(),
            live_url: project?.live_url || '',
            format: project?.format || '',
            featured: project?.featured || false,
            published: project?.published || false,
        },
    })

    const onSubmit = async (data: z.infer<typeof schema>) => {
        setSaving(true)
        setError('')
        try {
            const payload = {
                ...data,
                cover_url: coverUrl,
                images,
                category: categories,
                tags,
                description,
            }
            if (project) {
                await updateProject(project.id, payload)
            } else {
                await createProject(payload)
            }
            router.push('/admin/projects')
            router.refresh()
        } catch (err) {
            console.error(err)
            setError(err instanceof Error ? err.message : 'Could not save this project. Please try again.')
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
                            if (!project) setValue('slug', generateSlug(e.target.value))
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
                <div>
                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Tagline</label>
                    <input
                        {...register('tagline')}
                        className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent"
                    />
                </div>
            </div>

            {/* Cover */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Cover Image</label>
                <ImageUploader bucket="portfolio-images" onUpload={setCoverUrl} currentUrl={coverUrl} />
            </div>

            {/* Gallery */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Gallery Images</label>
                {images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                        {images.map((imageUrl) => (
                            <div key={imageUrl} className="relative bg-surface border border-border p-2">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={imageUrl} alt="" className="w-full aspect-video object-cover mb-2" />
                                <button
                                    type="button"
                                    onClick={() => setImages(images.filter((url) => url !== imageUrl))}
                                    className="w-full border border-border py-1 font-label text-[10px] uppercase tracking-wider text-muted hover:text-red-400 hover:border-red-400/40 transition-colors"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                <ImageUploader
                    key={images.length}
                    bucket="portfolio-images"
                    onUpload={(url) => setImages((current) => [...current, url])}
                />
            </div>

            {/* Categories */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Categories</label>
                <div className="flex flex-wrap gap-2 mb-2">
                    {categories.map((c) => (
                        <span key={c} className="bg-accent/20 text-accent px-2 py-1 text-xs flex items-center gap-1">
                            {c} <button type="button" onClick={() => setCategories(categories.filter((x) => x !== c))}><X className="w-3 h-3" /></button>
                        </span>
                    ))}
                </div>
                <input
                    value={catInput}
                    onChange={(e) => setCatInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (catInput.trim()) { setCategories([...categories, catInput.trim()]); setCatInput('') } } }}
                    placeholder="Type and press Enter"
                    className="w-full bg-surface border border-border px-4 py-2 font-body text-sm text-text focus:outline-none focus:border-accent"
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

            {/* Description */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Description</label>
                <RichEditor initialContent={description} onChange={setDescription} />
            </div>

            {/* Meta */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Client</label>
                    <input {...register('client')} className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent" />
                </div>
                <div>
                    <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Year</label>
                    <input type="number" {...register('year')} className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent" />
                </div>
            </div>

            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Live URL</label>
                <input {...register('live_url')} className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent" />
            </div>

            {/* Format */}
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Project Format</label>
                <select {...register('format')} className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent">
                    {PROJECT_FORMATS.map((f) => (
                        <option key={f.value} value={f.value}>{f.label}</option>
                    ))}
                </select>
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
                    {project ? 'Save Changes' : 'Create Project'}
                </button>
            </div>
        </form>
    )
}
