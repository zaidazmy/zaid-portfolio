import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Mail, Twitter, ArrowUpRight } from 'lucide-react'
import { NewsletterSignup } from './NewsletterSignup'
import { profile, hira } from '@/lib/content/site'

const workLinks = [
    { href: '/case-studies', label: 'Case Studies' },
    { href: '/portfolio', label: 'Design Portfolio' },
    { href: '/research', label: 'Research' },
    { href: '/services', label: 'Freelance' },
    { href: '/blog', label: 'Journal' },
]

const connectLinks = [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
]

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-border bg-bg">
            <div className="max-w-content mx-auto px-6 py-16">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
                    {/* Brand */}
                    <div className="md:col-span-5">
                        <div className="mb-3 flex items-center gap-2.5">
                            <Image
                                src="/images/logo.png"
                                alt=""
                                width={276}
                                height={168}
                                className="h-8 w-auto"
                            />
                            <span className="font-display text-lg font-semibold text-text">Zaid Azmy</span>
                        </div>
                        <p className="mb-6 max-w-xs font-body text-sm leading-relaxed text-muted">
                            {profile.role}. I design the things organizations use to teach, explain and
                            represent themselves — from {profile.location}.
                        </p>
                        <p className="mb-6 font-label text-[10px] uppercase tracking-[0.16em] text-faint">
                            {profile.availability.roles} · {profile.availability.freelance}
                        </p>
                        <div className="flex items-center gap-3">
                            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
                               className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent" aria-label="LinkedIn">
                                <Linkedin className="h-4 w-4" />
                            </a>
                            <a href={profile.twitter} target="_blank" rel="noopener noreferrer"
                               className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent" aria-label="Twitter">
                                <Twitter className="h-4 w-4" />
                            </a>
                            <a href={`mailto:${profile.email}`}
                               className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent" aria-label="Email">
                                <Mail className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 gap-8 md:col-span-4">
                        <div>
                            <h4 className="mb-4 font-label text-[10px] uppercase tracking-[0.2em] text-faint">Explore</h4>
                            <ul className="space-y-3">
                                {workLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="font-body text-sm text-text transition-colors hover:text-accent">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 font-label text-[10px] uppercase tracking-[0.2em] text-faint">Connect</h4>
                            <ul className="space-y-3">
                                {connectLinks.map((link) => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="font-body text-sm text-text transition-colors hover:text-accent">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                                <li>
                                    <a href={hira.url} target="_blank" rel="noopener noreferrer"
                                       className="inline-flex items-center gap-1 font-body text-sm text-text transition-colors hover:text-accent">
                                        {hira.name} <ArrowUpRight className="h-3 w-3" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="md:col-span-3">
                        <h4 className="mb-4 font-label text-[10px] uppercase tracking-[0.2em] text-faint">The Journal</h4>
                        <p className="mb-4 font-body text-sm text-muted">Notes on learning design, brand and craft — occasionally.</p>
                        <NewsletterSignup />
                    </div>
                </div>

                <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 md:flex-row">
                    <p className="font-label text-[10px] uppercase tracking-wider text-faint">
                        © {currentYear} Zaid Azmy — Designed and built by me.
                    </p>
                    <p className="font-label text-[10px] uppercase tracking-wider text-faint">
                        Next.js · Tailwind · Framer Motion
                    </p>
                </div>
            </div>
        </footer>
    )
}
