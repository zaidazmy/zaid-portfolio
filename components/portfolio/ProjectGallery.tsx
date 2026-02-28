'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface ProjectGalleryProps {
    images: string[]
    title: string
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

    if (images.length === 0) return null

    const openLightbox = (index: number) => setLightboxIndex(index)
    const closeLightbox = () => setLightboxIndex(null)
    const prev = () => setLightboxIndex((i) => (i !== null ? (i - 1 + images.length) % images.length : null))
    const next = () => setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null))

    return (
        <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((url, i) => (
                    <button
                        key={i}
                        onClick={() => openLightbox(i)}
                        className="relative overflow-hidden border border-border group"
                        style={{ aspectRatio: '4/3' }}
                    >
                        <Image
                            src={url}
                            alt={`${title} image ${i + 1}`}
                            fill
                            sizes="(max-width: 768px) 50vw, 33vw"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    </button>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-6"
                        onClick={closeLightbox}
                    >
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 text-white/60 hover:text-white z-10"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <button
                            onClick={(e) => { e.stopPropagation(); prev() }}
                            className="absolute left-6 text-white/60 hover:text-white z-10"
                        >
                            <ChevronLeft className="w-8 h-8" />
                        </button>

                        <div
                            className="relative max-w-4xl max-h-[80vh] w-full h-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={images[lightboxIndex]}
                                alt={`${title} image ${lightboxIndex + 1}`}
                                fill
                                sizes="100vw"
                                className="object-contain"
                            />
                        </div>

                        <button
                            onClick={(e) => { e.stopPropagation(); next() }}
                            className="absolute right-6 text-white/60 hover:text-white z-10"
                        >
                            <ChevronRight className="w-8 h-8" />
                        </button>

                        <div className="absolute bottom-6 font-label text-xs text-white/40">
                            {lightboxIndex + 1} / {images.length}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
