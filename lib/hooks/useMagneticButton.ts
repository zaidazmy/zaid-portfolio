'use client'

import { useRef, useCallback } from 'react'
import { useSpring } from 'framer-motion'

export function useMagneticButton() {
    const ref = useRef<HTMLDivElement>(null)
    const x = useSpring(0, { stiffness: 150, damping: 15 })
    const y = useSpring(0, { stiffness: 150, damping: 15 })

    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!ref.current) return
            const rect = ref.current.getBoundingClientRect()
            const centerX = rect.left + rect.width / 2
            const centerY = rect.top + rect.height / 2
            const distX = e.clientX - centerX
            const distY = e.clientY - centerY
            const distance = Math.sqrt(distX * distX + distY * distY)

            if (distance < 60) {
                x.set(distX * 0.2)
                y.set(distY * 0.2)
            }
        },
        [x, y]
    )

    const handleMouseLeave = useCallback(() => {
        x.set(0)
        y.set(0)
    }, [x, y])

    return { ref, x, y, handleMouseMove, handleMouseLeave }
}
