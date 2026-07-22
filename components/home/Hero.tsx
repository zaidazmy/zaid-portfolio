'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import Link from 'next/link'

export function Hero() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        let animationFrame = 0

        const resize = () => {
            const dpr = window.devicePixelRatio || 1
            canvas.width = window.innerWidth * dpr
            canvas.height = window.innerHeight * dpr
            canvas.style.width = `${window.innerWidth}px`
            canvas.style.height = `${window.innerHeight}px`
        }

        const handleMouse = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY }
        }

        const animate = () => {
            const ctx = canvas.getContext('2d')
            if (!ctx) return
            const dpr = window.devicePixelRatio || 1
            const w = canvas.width / dpr
            const h = canvas.height / dpr
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            const spacing = 38
            const cols = Math.ceil(w / spacing)
            const rows = Math.ceil(h / spacing)
            const mx = mouseRef.current.x
            const my = mouseRef.current.y
            const radius = 200

            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const x = col * spacing + spacing / 2
                    const y = row * spacing + spacing / 2
                    const dx = x - mx
                    const dy = y - my
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    const influence = Math.max(0, 1 - dist / radius)
                    const size = 0.8 + influence * 2.4
                    const alpha = 0.05 + influence * 0.4
                    ctx.beginPath()
                    ctx.arc(x * dpr, y * dpr, size * dpr, 0, Math.PI * 2)
                    ctx.fillStyle = `rgba(205, 235, 69, ${alpha})`
                    ctx.fill()
                }
            }
            animationFrame = requestAnimationFrame(animate)
        }

        resize()
        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', handleMouse)
        animationFrame = requestAnimationFrame(animate)
        return () => {
            window.removeEventListener('resize', resize)
            window.removeEventListener('mousemove', handleMouse)
            cancelAnimationFrame(animationFrame)
        }
    }, [])

    return (
        <section className="relative flex min-h-screen items-center overflow-hidden pt-16">
            <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0" />
            <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-bg/60 via-transparent to-bg" />
            <div className="pointer-events-none absolute -left-40 top-1/3 z-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

            <div className="relative z-10 mx-auto w-full max-w-content px-6">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="mb-7 flex flex-wrap items-center gap-3"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.2em] text-muted backdrop-blur">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            Founder of Hira
                        </span>
                        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-faint">
                            AI Consultant · Growth Strategist
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-[clamp(2.6rem,8.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-text"
                    >
                        I help businesses{' '}
                        <span className="font-heading font-normal italic text-accent">grow</span>
                        <br className="hidden sm:block" /> with AI.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.45 }}
                        className="mt-7 max-w-xl font-body text-base leading-relaxed text-muted md:text-lg"
                    >
                        I turn complex ideas into clear products and brands — then fold AI into
                        every workflow to ship faster and smarter. Design × strategy × automation,
                        from concept to execution.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="mt-9 flex flex-wrap items-center gap-4"
                    >
                        <Link
                            href="/case-studies"
                            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-label text-xs uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                        >
                            View the work <ArrowUpRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 font-label text-xs uppercase tracking-wider text-text transition-colors hover:border-accent hover:text-accent"
                        >
                            Book a call
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-[10px] uppercase tracking-[0.18em] text-faint"
                    >
                        <span>11+ yrs creating</span>
                        <span className="text-border">/</span>
                        <span>CMO · COO level</span>
                        <span className="text-border">/</span>
                        <span>Mawanella, Sri Lanka</span>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1"
            >
                <span className="font-label text-[9px] uppercase tracking-[0.3em] text-faint">Scroll</span>
                <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
                    <ArrowDown className="h-4 w-4 text-faint" />
                </motion.div>
            </motion.div>
        </section>
    )
}
