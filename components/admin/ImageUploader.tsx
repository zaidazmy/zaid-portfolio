'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import Image from 'next/image'
import { Upload, X, Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

interface ImageUploaderProps {
    bucket: 'portfolio-images' | 'blog-images'
    onUpload: (url: string) => void
    currentUrl?: string
    className?: string
}

export function ImageUploader({ bucket, onUpload, currentUrl, className }: ImageUploaderProps) {
    const [uploading, setUploading] = useState(false)
    const [preview, setPreview] = useState<string | null>(currentUrl || null)
    const [error, setError] = useState('')

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        const file = acceptedFiles[0]
        if (!file) return

        setUploading(true)
        setError('')
        try {
            const supabase = createClient()
            const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
            const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`

            const { error: uploadError } = await supabase.storage
                .from(bucket)
                .upload(fileName, file)

            if (uploadError) throw uploadError

            const { data } = supabase.storage.from(bucket).getPublicUrl(fileName)
            setPreview(data.publicUrl)
            onUpload(data.publicUrl)
        } catch (err) {
            console.error('Upload failed:', err)
            setError(err instanceof Error ? err.message : 'Upload failed. Please try again.')
        } finally {
            setUploading(false)
        }
    }, [bucket, onUpload])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: { 'image/*': [] },
        maxFiles: 1,
    })

    const handleRemove = () => {
        setPreview(null)
        onUpload('')
    }

    if (preview) {
        return (
            <div className={cn('relative border border-border group', className)}>
                <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
                    <Image src={preview} alt="Preview" fill className="object-cover" sizes="400px" />
                </div>
                <button
                    type="button"
                    onClick={handleRemove}
                    className="absolute top-2 right-2 bg-black/80 text-white p-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>
        )
    }

    return (
        <div
            {...getRootProps()}
            className={cn(
                'border-2 border-dashed border-border p-8 text-center transition-colors',
                isDragActive && 'border-accent bg-accent/5',
                className
            )}
        >
            <input {...getInputProps()} />
            {uploading ? (
                <Loader2 className="w-6 h-6 text-accent animate-spin mx-auto" />
            ) : (
                <>
                    <Upload className="w-6 h-6 text-muted mx-auto mb-2" />
                    <p className="font-body text-sm text-muted">
                        Drop an image here or click to browse
                    </p>
                </>
            )}
            {error && (
                <p className="font-body text-xs text-red-400 mt-3">
                    {error}
                </p>
            )}
        </div>
    )
}
