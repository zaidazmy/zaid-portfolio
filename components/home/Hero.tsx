'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const name = 'ZAID AZMY'
const letters = name.split('')

function seededRandom(seed: number) {
    const x = Math.sin(seed) * 10000
    return x - Math.floor(x)
}

function seededBetween(min: number, max: number, seed: number) {
    return seededRandom(seed) * (max - min) + min
}

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6">
            {/* SVG Grid Background */}
            <div className="absolute inset-0 opacity-[0.06]">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                            <path
                                d="M 60 0 L 0 0 0 60"
                                fill="none"
                                stroke="#E8B84B"
                                strokeWidth="0.5"
                                strokeDasharray="1000"
                                strokeDashoffset="1000"
                            >
                                <animate
                                    attributeName="stroke-dashoffset"
                                    from="1000"
                                    to="0"
                                    dur="3s"
                                    fill="freeze"
                                />
                            </path>
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            {/* Noise overlay */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 text-center max-w-5xl">
                {/* Label */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-label text-[11px] uppercase tracking-[0.3em] text-muted mb-8"
                >
                    Creative Strategist / Brand Communicator
                </motion.p>

                {/* Name - Letter Scatter */}
                <h1 className="font-display text-[clamp(80px,14vw,180px)] leading-[0.85] mb-6 overflow-visible">
                    <span className="sr-only">Zaid Azmy</span>
                    <span aria-hidden="true" className="inline-flex justify-center flex-wrap">
                        {letters.map((letter, i) => (
                            <motion.span
                                key={i}
                                initial={{
                                    x: seededBetween(-600, 600, i * 4 + 1),
                                    y: seededBetween(-400, 400, i * 4 + 2),
                                    rotate: seededBetween(-45, 45, i * 4 + 3),
                                    opacity: 0,
                                }}
                                animate={{
                                    x: 0,
                                    y: 0,
                                    rotate: 0,
                                    opacity: 1,
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 80,
                                    damping: 15,
                                    delay: i * 0.06,
                                }}
                                className={`inline-block ${letter === ' ' ? 'mx-4' : ''} text-text`}
                            >
                                {letter === ' ' ? '\u00A0' : letter}
                            </motion.span>
                        ))}
                    </span>
                </h1>

                {/* Subheading */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="font-heading text-xl md:text-2xl italic text-muted mb-8 max-w-2xl mx-auto"
                >
                    Building brands & campaigns that cut through noise.
                </motion.p>

                {/* Status Row */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0 }}
                    className="flex items-center justify-center gap-4 mb-10 flex-wrap"
                >
                    <div className="flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                        </span>
                        <span className="font-label text-[11px] uppercase tracking-wider text-muted">
                            Available for work
                        </span>
                    </div>
                    <span className="text-muted text-xs">·</span>
                    <span className="font-label text-[11px] uppercase tracking-wider text-muted">
                        Sri Lanka
                    </span>
                    <span className="text-muted text-xs">·</span>
                    <span className="font-label text-[11px] uppercase tracking-wider text-muted">
                        6 Years Experience
                    </span>
                </motion.div>

                {/* Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    className="flex items-center justify-center gap-4 flex-wrap"
                >
                    <Button variant="filled" size="lg" asChild href="/portfolio">
                        View My Work ↓
                    </Button>
                    <Button variant="outlined" size="lg" asChild href="/contact">
                        Let&apos;s Talk →
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 flex flex-col items-center gap-2"
            >
                <span className="font-label text-[10px] uppercase tracking-[0.3em] text-muted">
                    scroll
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    <ChevronDown className="w-4 h-4 text-muted" />
                </motion.div>
            </motion.div>
        </section>
    )
}
