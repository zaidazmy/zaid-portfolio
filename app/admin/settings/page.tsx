'use client'

import { useState, useEffect } from 'react'
import { Loader2, CheckCircle } from 'lucide-react'
import { getSettings, updateSetting } from '@/lib/queries/admin/settings'
import { revalidateSite } from '@/lib/queries/admin/revalidate'
import type { SiteSettings } from '@/types'

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState<SiteSettings | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [saved, setSaved] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        async function load() {
            try {
                setError('')
                const data = await getSettings()
                setSettings(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Could not load settings.')
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    async function handleSave(e: React.FormEvent) {
        e.preventDefault()
        if (!settings) return
        setSaving(true)
        setSaved(false)
        setError('')
        try {
            const entries = Object.entries(settings) as [string, string][]
            for (const [key, value] of entries) {
                await updateSetting(key, value)
            }
            await revalidateSite(['/', '/blog'])
            setSaved(true)
            setTimeout(() => setSaved(false), 2000)
        } catch (err) {
            console.error(err)
            setError(err instanceof Error ? err.message : 'Could not save settings.')
        }
        finally { setSaving(false) }
    }

    if (loading || !settings) return <div className="skeleton h-64 w-full max-w-2xl" />

    return (
        <div>
            <h1 className="font-display text-4xl text-text mb-8">Site Settings</h1>

            {error && (
                <div className="max-w-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 font-body text-sm text-red-300 mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSave} className="max-w-2xl space-y-6">
                {([
                    ['hero_headline', 'Hero Headline'],
                    ['hero_subtext', 'Hero Subtext'],
                    ['availability_text', 'Availability Text'],
                    ['meta_description', 'Meta Description'],
                    ['blog_headline', 'Blog Headline'],
                    ['blog_subtext', 'Blog Subtext'],
                    ['resume_url', 'Resume URL'],
                ] as [keyof SiteSettings, string][]).map(([key, label]) => (
                    <div key={key}>
                        <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-2">{label}</label>
                        {key === 'meta_description' || key === 'hero_subtext' || key === 'blog_subtext' ? (
                            <textarea
                                value={settings[key]}
                                onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                                rows={3}
                                className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent resize-none"
                            />
                        ) : (
                            <input
                                value={settings[key]}
                                onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                                className="w-full bg-surface border border-border px-4 py-3 font-body text-sm text-text focus:outline-none focus:border-accent"
                            />
                        )}
                    </div>
                ))}

                <div>
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={settings.open_to_work === 'true'}
                            onChange={(e) => setSettings({ ...settings, open_to_work: e.target.checked ? 'true' : 'false' })}
                            className="accent-accent"
                        />
                        <span className="font-body text-sm text-text">Open to Work</span>
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={saving}
                    className="bg-accent text-black px-6 py-3 font-label uppercase tracking-wider text-sm hover:bg-accent/90 disabled:opacity-50 flex items-center gap-2"
                >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <><CheckCircle className="w-4 h-4" /> Saved!</> : 'Save Settings'}
                </button>
            </form>
        </div>
    )
}
