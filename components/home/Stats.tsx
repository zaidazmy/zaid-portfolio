'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
    { value: 6, suffix: '', label: 'Years Active' },
    { value: 50, suffix: '+', label: 'Projects' },
    { value: 4, suffix: '', label: 'Countries' },
    { value: 15, suffix: '+', label: 'Brands' },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true })
    const [count, setCount] = useState(0)

    useEffect(() => {
        if (!isInView) return
        let start = 0
        const duration = 2000
        const startTime = performance.now()

        function step(currentTime: number) {
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            start = Math.floor(eased * value)
            setCount(start)
            if (progress < 1) requestAnimationFrame(step)
        }

        requestAnimationFrame(step)
    }, [isInView, value])

    return (
        <span ref={ref}>
            {count}
            {suffix}
        </span>
    )
}

export function Stats() {
    return (
        <section className="border-t border-b border-border py-12 md:py-16">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center relative"
                        >
                            {i > 0 && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border hidden md:block" />
                            )}
                            <div className="font-display text-5xl md:text-6xl text-text mb-2">
                                <Counter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="font-label text-[11px] uppercase tracking-[0.2em] text-muted">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
