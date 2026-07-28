'use client'

import { useState } from 'react'
import { Twitter, Linkedin, Link2, Check } from 'lucide-react'
import { siteUrl } from '@/lib/content/site'

interface ShareButtonsProps {
    title: string
    slug: string
}

export function ShareButtons({ title, slug }: ShareButtonsProps) {
    const [copied, setCopied] = useState(false)

    const url = typeof window !== 'undefined' ? window.location.href : `${siteUrl}/blog/${slug}`

    const shareToTwitter = () => {
        window.open(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
            '_blank'
        )
    }

    const shareToLinkedIn = () => {
        window.open(
            `https://linkedin.com/sharing/share-offsite?url=${encodeURIComponent(url)}`,
            '_blank'
        )
    }

    const copyLink = async () => {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="flex items-center gap-3">
            <span className="font-label text-[11px] uppercase tracking-wider text-muted mr-2">Share</span>
            <button
                onClick={shareToTwitter}
                className="w-9 h-9 border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
                title="Share on Twitter"
            >
                <Twitter className="w-4 h-4" />
            </button>
            <button
                onClick={shareToLinkedIn}
                className="w-9 h-9 border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
                title="Share on LinkedIn"
            >
                <Linkedin className="w-4 h-4" />
            </button>
            <button
                onClick={copyLink}
                className="w-9 h-9 border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-colors"
                title="Copy link"
            >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Link2 className="w-4 h-4" />}
            </button>
        </div>
    )
}
