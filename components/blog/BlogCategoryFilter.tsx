'use client'

import { cn } from '@/lib/utils'
import type { BlogCategory } from '@/types'

interface BlogCategoryFilterProps {
    categories: BlogCategory[]
    activeCategory: string
    onCategoryChange: (category: string) => void
}

export function BlogCategoryFilter({
    categories,
    activeCategory,
    onCategoryChange,
}: BlogCategoryFilterProps) {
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
                All
            </button>
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => onCategoryChange(cat.slug)}
                    className={cn(
                        'flex-shrink-0 px-4 py-2 font-label text-[12px] uppercase tracking-[0.15em] transition-all duration-300 border-b-2',
                        activeCategory === cat.slug
                            ? 'text-accent border-accent'
                            : 'text-muted border-transparent hover:text-text'
                    )}
                >
                    {cat.name}
                </button>
            ))}
        </div>
    )
}
