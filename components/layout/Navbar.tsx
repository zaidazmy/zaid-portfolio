'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
    { href: '/portfolio', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
]

export function Navbar() {
    const pathname = usePathname()
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 80)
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
                        ? 'backdrop-blur-md bg-bg/80 border-b border-border'
                        : 'bg-transparent'
                )}
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="font-display text-2xl text-text tracking-wider hover:text-accent transition-colors"
                    >
                        ZAID AZMY
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative font-label text-xs uppercase tracking-[0.2em] text-muted hover:text-text transition-colors py-2"
                            >
                                {link.label}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="navbar-active"
                                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Status Badge */}
                    <div className="hidden md:flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                        </span>
                        <span className="font-label text-[10px] uppercase tracking-wider text-muted">
                            Available
                        </span>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        className="md:hidden text-text p-2"
                        onClick={() => setMobileOpen(!mobileOpen)}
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
                        className="fixed inset-0 z-[99] bg-bg/95 backdrop-blur-lg flex flex-col items-center justify-center"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ delay: i * 0.08 }}
                                >
                                    <Link
                                        href={link.href}
                                        className={cn(
                                            'font-display text-4xl uppercase tracking-wider transition-colors',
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
                                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                            </span>
                            <span className="font-label text-xs uppercase tracking-wider text-muted">
                                Available for work
                            </span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
