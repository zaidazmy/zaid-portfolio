'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Project } from '@/types'

interface ProjectCardProps {
    project: Project
    index?: number
    variant?: 'default' | 'featured'
}

function getAspectRatio(format?: string, variant?: string) {
    if (variant === 'featured') return '16/10'
    switch (format) {
        case 'logo': return '4/3'
        case 'ux': return '16/10'
        case 'social-media': return '1/1'
        case 'print': return '3/4'
        default: return '16/10'
    }
}

export function ProjectCard({ project, index = 0, variant = 'default' }: ProjectCardProps) {
    const aspect = getAspectRatio(project.format, variant)
    // UX pieces are full-page screenshots: anchor the crop to the top so the
    // card previews the hero of the design, not a band from its middle.
    const objectPosition = project.format === 'ux' ? 'object-top' : 'object-center'

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ delay: index * 0.06, duration: 0.4 }}
        >
            <Link
                href={`/portfolio/${project.slug}`}
                className="group block relative overflow-hidden rounded-sm"
            >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: aspect }}>
                    {project.cover_url ? (
                        <Image
                            src={project.cover_url}
                            alt={project.title}
                            fill
                            sizes={variant === 'featured'
                                ? '(max-width: 768px) 100vw, 66vw'
                                : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                            }
                            className={`object-cover ${objectPosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-surface via-surface-2 to-surface flex items-center justify-center">
                            <span className="font-display text-6xl text-accent/10">
                                {project.title.charAt(0)}
                            </span>
                        </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Hover Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        <div className="flex items-center gap-2 mb-2">
                            {project.category.slice(0, 2).map(c => (
                                <span key={c} className="font-label text-[9px] uppercase tracking-widest text-accent bg-accent/10 px-2 py-0.5 backdrop-blur-sm">
                                    {c}
                                </span>
                            ))}
                        </div>
                        <h3 className="font-heading text-lg text-white leading-tight">{project.title}</h3>
                        {project.tagline && (
                            <p className="font-body text-xs text-white/60 mt-1 line-clamp-2">{project.tagline}</p>
                        )}
                    </div>

                    {/* Corner Info */}
                    {project.year && (
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="font-label text-[10px] text-white/50">{project.year}</span>
                        </div>
                    )}
                </div>

                {/* Below-image info (always visible) */}
                <div className="pt-3 pb-1">
                    <h3 className="font-heading text-base text-text group-hover:text-accent transition-colors duration-300 leading-tight">
                        {project.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                        {project.category.slice(0, 2).map(c => (
                            <span key={c} className="font-label text-[9px] uppercase tracking-wider text-muted">
                                {c}
                            </span>
                        ))}
                        {project.year && (
                            <>
                                <span className="text-border text-[9px]">·</span>
                                <span className="font-label text-[9px] text-muted">{project.year}</span>
                            </>
                        )}
                    </div>
                </div>
            </Link>
        </motion.div>
    )
}
