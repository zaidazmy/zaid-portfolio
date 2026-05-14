'use client'

import { useState, useEffect } from 'react'
import { Trash2, Plus, Loader2 } from 'lucide-react'
import { getAllTestimonialsAdmin, createTestimonial, updateTestimonial, deleteTestimonial } from '@/lib/queries/admin/testimonials'
import type { Testimonial } from '@/types'

export default function AdminTestimonialsPage() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState<Testimonial | null>(null)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [actionId, setActionId] = useState<string | null>(null)
    const [form, setForm] = useState({ name: '', role: '', company: '', quote: '' })

    useEffect(() => { loadData() }, [])

    async function loadData() {
        try {
            setError('')
            const data = await getAllTestimonialsAdmin()
            setTestimonials(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not load testimonials.')
        } finally {
            setLoading(false)
        }
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault()
        setSaving(true)
        setError('')
        try {
            if (editing) {
                await updateTestimonial(editing.id, form)
            } else {
                await createTestimonial({ ...form, published: true, sort_order: testimonials.length })
            }
            setShowForm(false)
            setEditing(null)
            setForm({ name: '', role: '', company: '', quote: '' })
            await loadData()
        } catch (err) {
            console.error(err)
            setError(err instanceof Error ? err.message : 'Could not save this testimonial.')
        }
        finally { setSaving(false) }
    }

    async function handleDelete(id: string) {
        if (!confirm('Delete?')) return
        setActionId(id)
        setError('')
        try {
            await deleteTestimonial(id)
            await loadData()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Could not delete this testimonial.')
        } finally {
            setActionId(null)
        }
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="font-display text-4xl text-text">Testimonials</h1>
                <button onClick={() => { setEditing(null); setForm({ name: '', role: '', company: '', quote: '' }); setShowForm(true) }} className="flex items-center gap-2 bg-accent text-black px-4 py-2 font-label uppercase tracking-wider text-xs hover:bg-accent/90">
                    <Plus className="w-4 h-4" /> Add
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSave} className="bg-surface border border-border p-6 mb-8 space-y-4">
                    <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="Name" className="w-full bg-bg border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" />
                    <div className="grid grid-cols-2 gap-4">
                        <input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Role" className="bg-bg border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" />
                        <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Company" className="bg-bg border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" />
                    </div>
                    <textarea value={form.quote} onChange={e => setForm({ ...form, quote: e.target.value })} required rows={3} placeholder="Quote" className="w-full bg-bg border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent resize-none" />
                    <button type="submit" disabled={saving} className="bg-accent text-black px-6 py-2 font-label uppercase tracking-wider text-sm hover:bg-accent/90 disabled:opacity-50 flex items-center gap-2">
                        {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save
                    </button>
                </form>
            )}

            {error && (
                <div className="border border-red-400/30 bg-red-400/10 px-4 py-3 font-body text-sm text-red-300 mb-6">
                    {error}
                </div>
            )}

            {loading ? <div className="skeleton h-32 w-full" /> : testimonials.length === 0 ? (
                <p className="text-muted font-body text-sm py-12 text-center">No testimonials yet.</p>
            ) : (
                <div className="space-y-2">
                    {testimonials.map(t => (
                        <div key={t.id} className="bg-surface border border-border p-4">
                            <p className="font-heading text-sm italic text-muted mb-2">&ldquo;{t.quote}&rdquo;</p>
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="font-body text-sm text-text">{t.name}</span>
                                    {t.role && <span className="text-muted text-xs ml-2">{t.role}{t.company ? `, ${t.company}` : ''}</span>}
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => { setEditing(t); setForm({ name: t.name, role: t.role || '', company: t.company || '', quote: t.quote }); setShowForm(true) }} className="font-label text-[10px] text-muted hover:text-accent uppercase tracking-wider">Edit</button>
                                    <button
                                        onClick={() => handleDelete(t.id)}
                                        disabled={actionId === t.id}
                                        className="text-muted hover:text-red-400 disabled:opacity-50"
                                    >
                                        {actionId === t.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
