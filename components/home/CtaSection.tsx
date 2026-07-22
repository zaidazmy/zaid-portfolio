'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/lib/content/site'

export function CtaSection() {
    return (
        <section className="border-t border-border py-24 md:py-36">
            <div className="mx-auto max-w-content px-6">
                <div className="relative overflow-hidden rounded-3xl border border-border bg-surface bg-grid-lines px-8 py-16 text-center md:px-16 md:py-24">
                    <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />
                    <div className="relative">
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-4 font-label text-xs uppercase tracking-[0.25em] text-accent"
                        >
                            Open to work & freelance
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.05 }}
                            className="mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tight text-text md:text-6xl"
                        >
                            Let&apos;s make AI actually{' '}
                            <span className="font-heading font-normal italic text-accent">pay off</span>.
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.12 }}
                            className="mx-auto mt-6 max-w-xl font-body text-base text-muted md:text-lg"
                        >
                            Whether it&apos;s automating a workflow, shipping a product, or building a brand —
                            if you need someone who owns the vision from concept to execution, let&apos;s talk.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.18 }}
                            className="mt-10 flex flex-wrap items-center justify-center gap-4"
                        >
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                            >
                                Start a conversation <ArrowUpRight className="h-4 w-4" />
                            </Link>
                            <a
                                href={`mailto:${profile.email}`}
                                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                            >
                                {profile.email}
                            </a>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
