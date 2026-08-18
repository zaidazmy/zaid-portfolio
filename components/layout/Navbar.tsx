'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
    { href: '/case-studies', label: 'Work' },
    { href: '/portfolio', label: 'Design' },
    { href: '/research', label: 'Research' },
    { href: '/services', label: 'Freelance' },
    { href: '/about', label: 'About' },
    { href: '/blog', label: 'Journal' },
]

export function Navbar() {
    const pathname = usePathname()
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const closeTimer = window.setTimeout(() => setMobileOpen(false), 0)
        return () => window.clearTimeout(closeTimer)
    }, [pathname])

    return (
        <>
            <motion.nav
                className={cn(
                    'fixed top-0 left-0 right-0 z-[100] transition-all duration-300',
                    scrolled
                        ? 'backdrop-blur-xl bg-bg/70 border-b border-border'
                        : 'bg-transparent'
                )}
            >
                <div className="max-w-content mx-auto px-6 flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="group flex items-center gap-2.5">
                        <Image
                            src="/images/logo.png"
                            alt=""
                            width={276}
                            height={168}
                            priority
                            className="h-7 w-auto transition-transform group-hover:-translate-y-0.5"
                        />
                        <span className="font-display text-base font-semibold tracking-tight text-text">
                            Zaid Azmy
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => {
                            const active = pathname === link.href || pathname.startsWith(link.href + '/')
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        'relative font-label text-[11px] uppercase tracking-[0.18em] transition-colors py-2',
                                        active ? 'text-text' : 'text-muted hover:text-text'
                                    )}
                                >
                                    {link.label}
                                    {active && (
                                        <motion.div
                                            layoutId="navbar-active"
                                            className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-accent"
                                        />
                                    )}
                                </Link>
                            )
                        })}
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-4">
                        <span className="flex items-center gap-1.5 font-label text-[10px] uppercase tracking-wider text-muted">
                            <span className="relative flex h-1.5 w-1.5">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-jade opacity-75 animate-ping" />
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-jade" />
                            </span>
                            Open to work
                        </span>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-2 font-label text-[11px] uppercase tracking-wider text-bg transition-transform hover:-translate-y-0.5"
                        >
                            Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-text p-2"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Menu"
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[99] bg-bg/95 backdrop-blur-lg flex flex-col items-center justify-center md:hidden"
                    >
                        <div className="flex flex-col items-center gap-7">
                            {[...navLinks, { href: '/contact', label: 'Contact' }].map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ delay: i * 0.06 }}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            'font-display text-3xl font-semibold tracking-tight transition-colors',
                                            pathname === link.href ? 'text-accent' : 'text-text hover:text-accent'
                                        )}
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <div className="mt-12 flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-jade opacity-75 animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-jade" />
                            </span>
                            <span className="font-label text-xs uppercase tracking-wider text-muted">
                                Open to work
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
