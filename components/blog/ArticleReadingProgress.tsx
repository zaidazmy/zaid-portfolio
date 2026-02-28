'use client'

import { RefObject } from 'react'
import { motion } from 'framer-motion'
import { useReadingProgress } from '@/lib/hooks/useReadingProgress'

interface ArticleReadingProgressProps {
    articleRef: RefObject<HTMLElement | null>
}

export function ArticleReadingProgress({ articleRef }: ArticleReadingProgressProps) {
    const progress = useReadingProgress(articleRef)

    return (
        <motion.div
            className="fixed top-[2px] left-0 right-0 h-[2px] bg-accent/60 z-[9998] origin-left"
            style={{ scaleX: progress }}
        />
    )
}
