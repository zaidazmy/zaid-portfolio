'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import type { Testimonial } from '@/types'

export function TestimonialCards({ testimonials }: { testimonials: Testimonial[] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
                <motion.div
                    key={t.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="group relative bg-surface border border-border p-8 hover:border-accent/30 transition-all duration-500"
                >
                    {/* Quote Icon */}
                    <div className="mb-5">
                        <Quote className="w-8 h-8 text-accent/20 group-hover:text-accent/40 transition-colors duration-500" />
                    </div>

                    {/* Content */}
                    <p className="font-body text-sm text-text/80 leading-relaxed mb-8 min-h-[80px]">
                        &ldquo;{t.quote}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-5 border-t border-border">
                        {t.avatar_url ? (
                            <div
                                className="w-10 h-10 rounded-full bg-cover bg-center border border-accent/20"
                                style={{ backgroundImage: `url(${t.avatar_url})` }}
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-display text-lg">
                                {t.name.charAt(0)}
                            </div>
                        )}
                        <div>
                            <p className="font-heading text-sm text-text leading-tight">{t.name}</p>
                            {t.role && (
                                <p className="font-label text-[10px] uppercase tracking-wider text-muted mt-0.5">{t.role}</p>
                            )}
                        </div>
                    </div>

                    {/* Accent line at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent/0 group-hover:bg-accent/40 transition-all duration-500" />
                </motion.div>
            ))}
        </div>
    )
}
