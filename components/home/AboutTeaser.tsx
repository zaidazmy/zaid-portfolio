'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function AboutTeaser() {
    return (
        <section className="py-24 md:py-32 border-t border-border">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Left - Pull Quote */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="font-heading text-2xl md:text-3xl italic text-muted leading-relaxed">
                            &ldquo;Creative strategist who translates complex ideas into clear,
                            compelling visual and written communication — and builds the systems
                            that make creative output consistent.&rdquo;
                        </p>
                    </motion.div>

                    {/* Right - Quick Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <ul className="space-y-4">
                            {[
                                ['Experience', '~6 years across brand, marketing & creative'],
                                ['Languages', 'English, Tamil, Sinhala, Arabic'],
                                ['Education', 'HND in Software Engineering'],
                                ['Location', 'Mawanella, Sri Lanka'],
                                ['Status', 'CMO at ESafe Solutions'],
                            ].map(([label, value]) => (
                                <li key={label} className="flex gap-4 border-b border-border pb-4">
                                    <span className="font-label text-[11px] uppercase tracking-wider text-accent w-28 flex-shrink-0 pt-0.5">
                                        {label}
                                    </span>
                                    <span className="font-body text-sm text-text">{value}</span>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href="/about"
                            className="inline-flex font-label text-sm uppercase tracking-[0.2em] text-accent hover:text-accent/80 transition-colors"
                        >
                            Read My Story →
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
