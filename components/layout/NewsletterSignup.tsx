'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'

export function NewsletterSignup() {
    const [email, setEmail] = useState('')
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [message, setMessage] = useState('')

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setStatus('loading')
        setMessage('')

        try {
            const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            })
            const result = await response.json().catch(() => ({}))

            if (!response.ok) {
                throw new Error(result.error || 'Subscription failed.')
            }

            setStatus('success')
            setMessage('You are on the list.')
            setEmail('')
        } catch (error) {
            setStatus('error')
            setMessage(error instanceof Error ? error.message : 'Subscription failed.')
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-2" noValidate>
            <div className="flex gap-2">
                <input
                    type="email"
                    value={email}
                    onChange={(event) => {
                        setEmail(event.target.value)
                        if (status !== 'idle') {
                            setStatus('idle')
                            setMessage('')
                        }
                    }}
                    placeholder="your@email.com"
                    aria-label="Email address"
                    required
                    /* min-w-0 lets the input shrink past its intrinsic size — without it
                       a flex child keeps min-width:auto and pushes the footer wide enough
                       to give the whole page a horizontal scrollbar. */
                    className="min-w-0 flex-1 bg-surface border border-border px-3 py-2 text-sm font-body text-text placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                />
                <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="shrink-0 bg-accent text-black px-4 py-2 font-label text-xs uppercase tracking-wider hover:bg-accent/90 transition-colors disabled:opacity-60"
                >
                    {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Subscribe'}
                </button>
            </div>
            {message && (
                <p className={`font-body text-xs ${status === 'success' ? 'text-accent' : 'text-red-400'}`}>
                    {message}
                </p>
            )}
        </form>
    )
}
