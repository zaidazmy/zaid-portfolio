'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import type { Project } from '@/types'

interface ProjectCardProps {
    project: Project
    index?: number
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
        >
            <Link
                href={`/portfolio/${project.slug}`}
                className="group block bg-surface border border-border overflow-hidden hover-glow transition-all duration-300"
            >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    {project.cover_url ? (
                        <Image
                            src={project.cover_url}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-surface to-surface-2 flex items-center justify-center">
                            <span className="font-display text-4xl text-accent/20">ZA</span>
                        </div>
                    )}

                    {/* Category Badge */}
                    {project.category[0] && (
                        <div className="absolute top-4 left-4 z-10">
                            <Badge variant="accent">{project.category[0]}</Badge>
                        </div>
                    )}

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Title on Hover */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <h3 className="font-heading text-xl text-text">{project.title}</h3>
                        {project.tagline && (
                            <p className="font-body text-xs text-muted mt-1">{project.tagline}</p>
                        )}
                    </div>

                    {/* Year */}
                    {project.year && (
                        <div className="absolute bottom-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="font-label text-[11px] text-muted">{project.year}</span>
                        </div>
                    )}
                </div>

                {/* Fallback text below image (visible without hover on mobile) */}
                <div className="p-4 md:hidden">
                    <h3 className="font-heading text-lg text-text">{project.title}</h3>
                    {project.tagline && (
                        <p className="font-body text-xs text-muted mt-1">{project.tagline}</p>
                    )}
                </div>
            </Link>
        </motion.div>
    )
}
