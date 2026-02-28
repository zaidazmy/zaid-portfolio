'use client'

import { useState, useEffect, useMemo } from 'react'
import { cn } from '@/lib/utils'

interface TocItem {
    id: string
    text: string
    level: number
}

interface TableOfContentsProps {
    content: string
}

export function TableOfContents({ content }: TableOfContentsProps) {
    const [activeId, setActiveId] = useState<string>('')

    const headings = useMemo(() => {
        const items: TocItem[] = []
        const regex = /<(h[23])[^>]*id="([^"]*)"[^>]*>(.*?)<\/\1>/gi
        const regexNoId = /<(h[23])[^>]*>(.*?)<\/\1>/gi

        // Try with IDs first
        let match = regex.exec(content)
        while (match) {
            items.push({
                id: match[2],
                text: match[3].replace(/<[^>]*>/g, ''),
                level: parseInt(match[1].charAt(1)),
            })
            match = regex.exec(content)
        }

        // If no IDs, generate from text
        if (items.length === 0) {
            let m = regexNoId.exec(content)
            while (m) {
                const text = m[2].replace(/<[^>]*>/g, '')
                const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                items.push({ id, text, level: parseInt(m[1].charAt(1)) })
                m = regexNoId.exec(content)
            }
        }

        return items
    }, [content])

    useEffect(() => {
        if (headings.length === 0) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id)
                    }
                })
            },
            { rootMargin: '-80px 0px -80% 0px' }
        )

        headings.forEach(({ id }) => {
            const el = document.getElementById(id)
            if (el) observer.observe(el)
        })

        return () => observer.disconnect()
    }, [headings])

    if (headings.length === 0) return null

    return (
        <nav className="hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
            <h4 className="font-label text-[11px] uppercase tracking-[0.2em] text-muted mb-4">
                On this page
            </h4>
            <ul className="space-y-2">
                {headings.map((heading) => (
                    <li key={heading.id}>
                        <a
                            href={`#${heading.id}`}
                            onClick={(e) => {
                                e.preventDefault()
                                document.getElementById(heading.id)?.scrollIntoView({ behavior: 'smooth' })
                            }}
                            className={cn(
                                'block font-body text-xs transition-colors duration-200',
                                heading.level === 3 && 'pl-4',
                                activeId === heading.id ? 'text-accent' : 'text-muted hover:text-text'
                            )}
                        >
                            {heading.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
