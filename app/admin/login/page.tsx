'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const supabase = createClient()
            const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
            if (authError) throw authError
            router.push('/admin')
            router.refresh()
        } catch {
            setError('Invalid credentials. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-bg flex items-center justify-center px-6">
            <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                    <h1 className="font-display text-4xl text-text mb-2">ZAID AZMY</h1>
                    <p className="font-label text-[11px] uppercase tracking-[0.3em] text-muted">Admin Access</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-surface border border-border p-8 space-y-6">
                    <div>
                        <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full bg-bg border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent transition-colors"
                        />
                    </div>
                    <div>
                        <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full bg-bg border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent transition-colors"
                        />
                    </div>

                    {error && <p className="font-body text-sm text-red-400">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-accent text-black py-3 font-label uppercase tracking-wider text-sm hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    )
}
