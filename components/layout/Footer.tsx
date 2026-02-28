import Link from 'next/link'
import { Linkedin, Mail, Phone } from 'lucide-react'

const workLinks = [
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/blog', label: 'Blog' },
]

const connectLinks = [
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
]

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-border bg-bg">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Left - Branding */}
                    <div>
                        <h3 className="font-display text-3xl text-text mb-2">ZAID AZMY</h3>
                        <p className="font-body text-sm text-muted mb-6">
                            Creative Strategist from Sri Lanka
                        </p>
                        <div className="flex items-center gap-4">
                            <a
                                href="https://linkedin.com/in/zaidazmy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted hover:text-accent transition-colors"
                            >
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a
                                href="mailto:zaidazmy@email.com"
                                className="text-muted hover:text-accent transition-colors"
                            >
                                <Mail className="w-4 h-4" />
                            </a>
                            <a
                                href="tel:+94760448858"
                                className="text-muted hover:text-accent transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Center - Links */}
                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="font-label text-[11px] uppercase tracking-[0.2em] text-muted mb-4">
                                Work
                            </h4>
                            <ul className="space-y-3">
                                {workLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="font-body text-sm text-text hover:text-accent transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-label text-[11px] uppercase tracking-[0.2em] text-muted mb-4">
                                Connect
                            </h4>
                            <ul className="space-y-3">
                                {connectLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="font-body text-sm text-text hover:text-accent transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right - Newsletter Teaser */}
                    <div>
                        <h4 className="font-label text-[11px] uppercase tracking-[0.2em] text-muted mb-4">
                            Stay Updated
                        </h4>
                        <p className="font-body text-sm text-muted mb-4">
                            Get new posts in your inbox
                        </p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="flex-1 bg-surface border border-border px-3 py-2 text-sm font-body text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                            />
                            <button className="bg-accent text-black px-4 py-2 font-label text-xs uppercase tracking-wider hover:bg-accent/90 transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-16 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="font-label text-[10px] uppercase tracking-wider text-muted">
                        © {currentYear} Zaid Azmy. All rights reserved.
                    </p>
                    <p className="font-label text-[10px] uppercase tracking-wider text-muted">
                        Built with Next.js
                    </p>
                </div>
            </div>
        </footer>
    )
}
