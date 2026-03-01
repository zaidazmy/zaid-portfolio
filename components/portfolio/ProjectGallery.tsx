'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'

interface ProjectGalleryProps {
    images: string[]
    title: string
    format?: string
}

function getLayoutForFormat(format?: string, imageCount?: number) {
    switch (format) {
        case 'logo':
            return 'grid grid-cols-2 md:grid-cols-3 gap-4'
        case 'ux':
            return 'flex flex-col gap-0'
        case 'social-media':
            return 'grid grid-cols-2 md:grid-cols-3 gap-3'
        case 'print':
            return 'grid grid-cols-1 md:grid-cols-2 gap-6'
        case 'branding':
            return 'flex flex-col gap-0'
        case 'campaign':
            return 'flex flex-col gap-0'
        default:
            return imageCount && imageCount <= 4
                ? 'grid grid-cols-1 md:grid-cols-2 gap-4'
                : 'flex flex-col gap-0'
    }
}

function getImageAspect(format?: string) {
    switch (format) {
        case 'logo': return '1/1'
        case 'social-media': return '1/1'
        case 'print': return '3/4'
        default: return undefined
    }
}

export function ProjectGallery({ images, title, format }: ProjectGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

    if (images.length === 0) return null

    const layout = getLayoutForFormat(format, images.length)
    const aspect = getImageAspect(format)
    const isFullBleed = !format || format === 'ux' || format === 'branding' || format === 'campaign'

    return (
        <>
            <div className={layout}>
                {images.map((url, i) => (
                    <motion.button
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}
                        onClick={() => setLightboxIndex(i)}
                        className="relative overflow-hidden group block w-full"
                        style={aspect ? { aspectRatio: aspect } : undefined}
                    >
                        {isFullBleed ? (
                            <Image
                                src={url}
                                alt={`${title} — image ${i + 1}`}
                                width={1400}
                                height={900}
                                className="w-full h-auto object-cover"
                                sizes="(max-width: 768px) 100vw, 900px"
                            />
                        ) : (
                            <div className="relative w-full h-full">
                                <Image
                                    src={url}
                                    alt={`${title} — image ${i + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 50vw, 33vw"
                                    className="object-cover"
                                />
                            </div>
                        )}
                        {/* Zoom icon on hover */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                            <ZoomIn className="w-6 h-6 text-white/0 group-hover:text-white/80 transition-colors duration-300" />
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 md:p-8"
                        onClick={() => setLightboxIndex(null)}
                    >
                        <button
                            onClick={() => setLightboxIndex(null)}
                            className="absolute top-4 right-4 md:top-8 md:right-8 text-white/40 hover:text-white z-10 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {images.length > 1 && (
                            <button
                                onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null)) }}
                                className="absolute left-4 md:left-8 text-white/40 hover:text-white z-10 transition-colors"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>
                        )}

                        <div
                            className="relative max-w-5xl max-h-[85vh] w-full h-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={images[lightboxIndex]}
                                alt={`${title} — image ${lightboxIndex + 1}`}
                                fill
                                sizes="100vw"
                                className="object-contain"
                            />
                        </div>

                        {images.length > 1 && (
                            <button
                                onClick={(e) => { e.stopPropagation(); setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null)) }}
                                className="absolute right-4 md:right-8 text-white/40 hover:text-white z-10 transition-colors"
                            >
                                <ChevronRight className="w-8 h-8" />
                            </button>
                        )}

                        <div className="absolute bottom-4 md:bottom-8 font-label text-xs text-white/30 tracking-wider">
                            {lightboxIndex + 1} / {images.length}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
