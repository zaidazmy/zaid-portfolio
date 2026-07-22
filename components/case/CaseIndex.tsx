'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { CaseCard } from './CaseCard'
import { caseStudies, caseCategories, type CaseCategory } from '@/lib/content/case-studies'
import { cn } from '@/lib/utils'

type Filter = 'All' | CaseCategory

export function CaseIndex() {
    const [filter, setFilter] = useState<Filter>('All')
    const filters: Filter[] = ['All', ...caseCategories]

    const visible =
        filter === 'All'
            ? caseStudies
            : caseStudies.filter((c) => c.categories.includes(filter))

    return (
        <div>
            <div className="mb-10 flex flex-wrap gap-2">
                {filters.map((f) => {
                    const count = f === 'All' ? caseStudies.length : caseStudies.filter((c) => c.categories.includes(f)).length
                    return (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={cn(
                                'rounded-full border px-4 py-2 font-label text-[11px] uppercase tracking-wider transition-colors',
                                filter === f
                                    ? 'border-accent bg-accent text-bg'
                                    : 'border-border text-muted hover:border-accent hover:text-text'
                            )}
                        >
                            {f} <span className="opacity-60">{count}</span>
                        </button>
                    )
                })}
            </div>

            <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {visible.map((study) => (
                    <motion.div
                        key={study.slug}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <CaseCard study={study} />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    )
}
