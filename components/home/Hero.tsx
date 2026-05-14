'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'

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

            const spacing = 40
            const cols = Math.ceil(w / spacing)
            const rows = Math.ceil(h / spacing)
            const mx = mouseRef.current.x
            const my = mouseRef.current.y
            const radius = 180

            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const x = col * spacing + spacing / 2
                    const y = row * spacing + spacing / 2
                    const dx = x - mx
                    const dy = y - my
                    const dist = Math.sqrt(dx * dx + dy * dy)
                    const influence = Math.max(0, 1 - dist / radius)

                    const baseSize = 1
                    const size = baseSize + influence * 2.5
                    const alpha = 0.08 + influence * 0.35

                    ctx.beginPath()
                    ctx.arc(x * dpr, y * dpr, size * dpr, 0, Math.PI * 2)
                    ctx.fillStyle = `rgba(232, 184, 75, ${alpha})`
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
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Dot grid canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 pointer-events-none z-0"
            />

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-transparent to-bg pointer-events-none z-[1]" />

            <div className="relative z-10 text-center px-6">
                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="font-label text-[11px] md:text-xs uppercase tracking-[0.4em] text-muted mb-6"
                >
                    Creative Strategist / Brand Communicator
                </motion.p>

                {/* Name — subtle fade + scale */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="font-display text-[clamp(3rem,12vw,10rem)] text-text leading-[0.85] tracking-tight mb-6"
                >
                    ZAID AZMY
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="font-heading text-lg md:text-xl italic text-muted max-w-lg mx-auto mb-8"
                >
                    Building brands &amp; campaigns that cut through noise.
                </motion.p>

                {/* Status row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-10"
                >
                    <span className="flex items-center gap-1.5 font-label text-[10px] uppercase tracking-wider text-muted">
                        <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
                        </span>
                        Available for work
                    </span>
                    <span className="text-border text-[10px]">·</span>
                    <span className="font-label text-[10px] uppercase tracking-wider text-muted">Sri Lanka</span>
                    <span className="text-border text-[10px]">·</span>
                    <span className="font-label text-[10px] uppercase tracking-wider text-muted">6 Years Experience</span>
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    className="flex flex-wrap items-center justify-center gap-4"
                >
                    <Button variant="filled" size="lg" href="/portfolio">
                        View My Work ↓
                    </Button>
                    <Button variant="outlined" size="lg" href="/contact">
                        Let&apos;s Talk →
                    </Button>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
            >
                <span className="font-label text-[9px] uppercase tracking-[0.3em] text-muted">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                >
                    <ChevronDown className="w-4 h-4 text-muted" />
                </motion.div>
            </motion.div>
        </section>
    )
}
