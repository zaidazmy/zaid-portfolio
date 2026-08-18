'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { formatDateShort } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface Message {
    id: string
    name: string
    email: string
    project_type: string
    budget: string
    message: string
    read: boolean
    created_at: string
}

export default function AdminMessagesPage() {
    const [messages, setMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState(true)
    const [expanded, setExpanded] = useState<string | null>(null)
    const [error, setError] = useState('')

    async function loadMessages() {
        try {
            setError('')
            const supabase = createClient()
            const { data, error: loadError } = await supabase
                .from('contact_submissions')
                .select('*')
                .order('created_at', { ascending: false })
            if (loadError) throw loadError
            setMessages(data || [])
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not load messages.')
        }
        setLoading(false)
    }

    async function markAsRead(id: string) {
        const supabase = createClient()
        const { error: updateError } = await supabase.from('contact_submissions').update({ read: true }).eq('id', id)
        if (updateError) {
            setError(updateError.message)
            return
        }
        setMessages((current) => current.map(m => m.id === id ? { ...m, read: true } : m))
    }

    function handleRowClick(msg: Message) {
        setExpanded(expanded === msg.id ? null : msg.id)
        if (!msg.read) markAsRead(msg.id)
    }

    useEffect(() => {
        const loadTimer = window.setTimeout(() => loadMessages(), 0)
        return () => window.clearTimeout(loadTimer)
    }, [])

    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">Messages</h1>

            {error && (
                <div className="border border-red-400/30 bg-red-400/10 px-4 py-3 font-body text-sm text-red-300 mb-6">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="space-y-3">{[1, 2, 3].map(i => <div key={i} className="skeleton h-16 w-full" />)}</div>
            ) : messages.length === 0 ? (
                <p className="text-muted font-body text-sm py-12 text-center">No messages yet.</p>
            ) : (
                <div className="space-y-1">
                    {messages.map((msg) => (
                        <div key={msg.id}>
                            <button
                                onClick={() => handleRowClick(msg)}
                                className={cn(
                                    'w-full text-left flex items-center gap-4 p-4 transition-colors',
                                    !msg.read
                                        ? 'bg-surface-2 border-l-4 border-l-accent border border-border'
                                        : 'bg-surface border border-border'
                                )}
                            >
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <span className="font-body text-sm text-text">{msg.name}</span>
                                        {!msg.read && <span className="w-2 h-2 rounded-full bg-accent" />}
                                    </div>
                                    <span className="font-label text-[10px] text-muted">{msg.email}</span>
                                </div>
                                <span className="font-label text-[10px] text-muted uppercase">{msg.project_type}</span>
                                <span className="font-label text-[10px] text-muted">{formatDateShort(msg.created_at)}</span>
                            </button>
                            {expanded === msg.id && (
                                <div className="bg-surface border border-t-0 border-border p-6">
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <span className="font-label text-[10px] uppercase text-muted block mb-1">Project Type</span>
                                            <span className="font-body text-sm text-text">{msg.project_type}</span>
                                        </div>
                                        <div>
                                            <span className="font-label text-[10px] uppercase text-muted block mb-1">Timeline</span>
                                            <span className="font-body text-sm text-text">{msg.budget}</span>
                                        </div>
                                    </div>
                                    <div>
                                        <span className="font-label text-[10px] uppercase text-muted block mb-1">Message</span>
                                        <p className="font-body text-sm text-text leading-relaxed">{msg.message}</p>
                                    </div>
                                    <div className="mt-4">
                                        <a href={`mailto:${msg.email}`} className="font-label text-xs text-accent uppercase tracking-wider hover:text-accent/80">Reply via Email →</a>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
