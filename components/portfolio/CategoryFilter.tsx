'use client'

import { cn } from '@/lib/utils'

interface CategoryFilterProps {
    categories: string[]
    activeCategory: string
    onCategoryChange: (category: string) => void
    counts?: Record<string, number>
}

export function CategoryFilter({
    categories,
    activeCategory,
    onCategoryChange,
    counts,
}: CategoryFilterProps) {
    return (
        <div className="flex items-center gap-1 overflow-x-auto pb-2 mb-8 scrollbar-hide">
            <button
                onClick={() => onCategoryChange('all')}
                className={cn(
                    'flex-shrink-0 px-4 py-2 font-label text-[12px] uppercase tracking-[0.15em] transition-all duration-300 border-b-2',
                    activeCategory === 'all'
                        ? 'text-accent border-accent'
                        : 'text-muted border-transparent hover:text-text'
                )}
            >
                All{counts && ` (${Object.values(counts).reduce((a, b) => a + b, 0)})`}
            </button>
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onCategoryChange(cat)}
                    className={cn(
                        'flex-shrink-0 px-4 py-2 font-label text-[12px] uppercase tracking-[0.15em] transition-all duration-300 border-b-2',
                        activeCategory === cat
                            ? 'text-accent border-accent'
                            : 'text-muted border-transparent hover:text-text'
                    )}
                >
                    {cat}
                    {counts && counts[cat] ? ` (${counts[cat]})` : ''}
                </button>
            ))}
        </div>
    )
}
