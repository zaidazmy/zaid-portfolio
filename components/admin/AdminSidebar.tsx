'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
    LayoutDashboard, FolderOpen, FileText, Briefcase,
    Quote, Settings, Mail, LogOut, Menu, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/projects', label: 'Portfolio', icon: FolderOpen },
    { href: '/admin/blog', label: 'Blog', icon: FileText },
    { href: '/admin/services', label: 'Services', icon: Briefcase },
    { href: '/admin/testimonials', label: 'Testimonials', icon: Quote },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
    { href: '/admin/messages', label: 'Messages', icon: Mail },
]

export function AdminSidebar() {
    const pathname = usePathname()
    const router = useRouter()
    const [mobileOpen, setMobileOpen] = useState(false)

    const handleLogout = async () => {
        const supabase = createClient()
        await supabase.auth.signOut()
        router.push('/admin/login')
    }

    const isActive = (href: string) => {
        if (href === '/admin') return pathname === '/admin'
        return pathname.startsWith(href)
    }

    const sidebar = (
        <div className="flex flex-col h-full bg-surface border-r border-border">
            <div className="p-6 border-b border-border">
                <Link href="/admin" className="font-display text-xl text-text">
                    ZAID AZMY
                </Link>
                <p className="font-label text-[9px] uppercase tracking-wider text-muted mt-1">
                    Admin Panel
                </p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors',
                            isActive(item.href)
                                ? 'bg-accent text-black font-medium'
                                : 'text-muted hover:bg-surface-2 hover:text-text'
                        )}
                    >
                        <item.icon className="w-4 h-4" />
                        <span className="font-body">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-border">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-3 py-2.5 w-full rounded-sm text-sm text-muted hover:bg-surface-2 hover:text-text transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    <span className="font-body">Logout</span>
                </button>
            </div>
        </div>
    )

    return (
        <>
            {/* Desktop */}
            <aside className="hidden md:block fixed left-0 top-0 bottom-0 w-60 z-50">
                {sidebar}
            </aside>

            {/* Mobile Toggle */}
            <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden fixed top-4 left-4 z-[60] bg-surface border border-border p-2 rounded-sm"
            >
                {mobileOpen ? <X className="w-5 h-5 text-text" /> : <Menu className="w-5 h-5 text-text" />}
            </button>

            {/* Mobile Drawer */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 z-50 flex">
                    <aside className="w-60">{sidebar}</aside>
                    <div className="flex-1 bg-black/50" onClick={() => setMobileOpen(false)} />
                </div>
            )}
        </>
    )
}
