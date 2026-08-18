'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        let animationFrame = 0

        const resize = () => {
            const dpr = window.devicePixelRatio || 1
            // clientWidth excludes the scrollbar; innerWidth does not, and the few
            // pixels of difference were enough to scroll the page sideways.
            const w = document.documentElement.clientWidth
            const h = window.innerHeight
            canvas.width = w * dpr
            canvas.height = h * dpr
            canvas.style.width = `${w}px`
            canvas.style.height = `${h}px`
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
        <section className="relative min-h-screen overflow-hidden pt-16 lg:flex lg:items-center">
            {/* The dot field only runs across the copy side on desktop, so it never
                adds noise on top of the photograph. */}
            <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0 lg:right-[56%]" />
            <div className="pointer-events-none absolute -left-40 top-1/3 z-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />

            {/* Hero photograph. The subject sits right of centre with clean negative
                space to their left, so on desktop the photo runs full-bleed and the
                copy is set into that empty half. Below lg the frame is too narrow for
                that, so the photo takes the top band and the copy sits underneath it
                on clean ground rather than across the subject's face. */}
            <div className="absolute inset-x-0 top-16 z-[1] h-[42vh] lg:inset-0 lg:h-auto">
                <Image
                    src="/images/hero-banner.jpg"
                    alt="Zaid Azmy wearing a VR headset, lit in signal lime"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[80%_center] lg:object-center"
                />
                {/* desktop: darken the photo's own empty left half, no visible seam */}
                <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-bg from-25% via-bg/80 via-45% to-transparent lg:block" />
                {/* mobile: dissolve the foot of the photo into the page */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-bg via-bg/70 to-transparent lg:hidden" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
            </div>

            <div className="relative z-10 mx-auto w-full max-w-content px-6 pt-[calc(42vh+1rem)] pb-28 lg:pt-0 lg:pb-0">
                <div className="max-w-2xl lg:max-w-[48%]">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="mb-7 flex flex-wrap items-center gap-3"
                    >
                        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.2em] text-muted backdrop-blur">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                            Open to roles from March 2027
                        </span>
                        <span className="font-label text-[10px] uppercase tracking-[0.2em] text-faint">
                            Brand · UI · Learning Materials
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.03em] text-text"
                    >
                        I design the things organizations use to{' '}
                        <span className="font-heading font-normal italic text-accent">teach</span>,{' '}
                        <span className="font-heading font-normal italic text-accent">explain</span>, and{' '}
                        <span className="font-heading font-normal italic text-accent">represent</span>{' '}
                        themselves.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="mt-6 max-w-xl font-heading text-sm italic leading-relaxed text-accent md:text-base lg:max-w-lg"
                    >
                        Shipped a product localized into 8 languages · Design lead for national-scale
                        events · AI-accelerated workflow
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="mt-5 max-w-xl font-body text-base leading-relaxed text-muted lg:max-w-md"
                    >
                        Brand systems, learning materials, and interfaces. I build the content as
                        well as the container.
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
                            Get in touch
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-[10px] uppercase tracking-[0.18em] text-faint"
                    >
                        <span>Colombo or remote</span>
                        <span className="text-border">/</span>
                        <span>Freelance now</span>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 lg:flex flex-col items-center gap-1 lg:left-[max(1.5rem,calc(50vw-600px+1.5rem))] lg:translate-x-0 lg:items-start"
            >
                <span className="font-label text-[9px] uppercase tracking-[0.3em] text-faint">Scroll</span>
                <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
                    <ArrowDown className="h-4 w-4 text-faint" />
                </motion.div>
            </motion.div>
        </section>
    )
}
