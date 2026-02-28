'use client'

import { useState, useEffect, RefObject } from 'react'

export function useReadingProgress(ref: RefObject<HTMLElement | null>): number {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const element = ref.current
        if (!element) return

        const handleScroll = () => {
            const rect = element.getBoundingClientRect()
            const windowHeight = window.innerHeight
            const elementTop = rect.top
            const elementHeight = rect.height

            if (elementTop >= windowHeight) {
                setProgress(0)
                return
            }

            if (elementTop + elementHeight <= 0) {
                setProgress(1)
                return
            }

            const scrolled = windowHeight - elementTop
            const total = elementHeight + windowHeight
            const pct = Math.min(Math.max(scrolled / total, 0), 1)
            setProgress(pct)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        handleScroll()

        return () => window.removeEventListener('scroll', handleScroll)
    }, [ref])

    return progress
}
