'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, X, Plus } from 'lucide-react'
import { createService, updateService } from '@/lib/queries/admin/services'
import type { Service } from '@/types'

interface ServiceFormProps {
    service?: Service
    onClose?: () => void
}

export function ServiceForm({ service, onClose }: ServiceFormProps) {
    const router = useRouter()
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [title, setTitle] = useState(service?.title || '')
    const [description, setDescription] = useState(service?.description || '')
    const [deliverables, setDeliverables] = useState<string[]>(service?.deliverables || [])
    const [delInput, setDelInput] = useState('')
    const [priceLabel, setPriceLabel] = useState(service?.price_label || '')
    const [icon, setIcon] = useState(service?.icon || '')
    const [published, setPublished] = useState(service?.published ?? true)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError('')
        try {
            const payload = { title, description, deliverables, price_label: priceLabel, icon, published }
            if (service) {
                await updateService(service.id, payload)
            } else {
                await createService(payload)
            }
            router.refresh()
            onClose?.()
        } catch (err) {
            console.error(err)
            setError(err instanceof Error ? err.message : 'Could not save this service. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-1">Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full bg-surface border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" />
            </div>
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-1">Icon (emoji)</label>
                <input value={icon} onChange={(e) => setIcon(e.target.value)} className="w-full bg-surface border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" placeholder="🎨" />
            </div>
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-1">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full bg-surface border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent resize-none" />
            </div>
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-1">Deliverables</label>
                <div className="space-y-1 mb-2">
                    {deliverables.map((d, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <span className="font-body text-sm text-text flex-1">{d}</span>
                            <button type="button" onClick={() => setDeliverables(deliverables.filter((_, j) => j !== i))}><X className="w-3 h-3 text-muted" /></button>
                        </div>
                    ))}
                </div>
                <div className="flex gap-2">
                    <input value={delInput} onChange={(e) => setDelInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (delInput.trim()) { setDeliverables([...deliverables, delInput.trim()]); setDelInput('') } } }} className="flex-1 bg-surface border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" placeholder="Add deliverable" />
                    <button type="button" onClick={() => { if (delInput.trim()) { setDeliverables([...deliverables, delInput.trim()]); setDelInput('') } }} className="bg-surface-2 px-3 py-2 text-muted hover:text-text"><Plus className="w-4 h-4" /></button>
                </div>
            </div>
            <div>
                <label className="font-label text-[11px] uppercase tracking-wider text-muted block mb-1">Price Label</label>
                <input value={priceLabel} onChange={(e) => setPriceLabel(e.target.value)} className="w-full bg-surface border border-border px-3 py-2 font-body text-sm text-text focus:outline-none focus:border-accent" placeholder="From $300" />
            </div>
            <label className="flex items-center gap-2">
                <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="accent-accent" />
                <span className="font-body text-sm text-text">Published</span>
            </label>
            {error && (
                <div className="border border-red-400/30 bg-red-400/10 px-3 py-2 font-body text-sm text-red-300">
                    {error}
                </div>
            )}
            <button type="submit" disabled={saving} className="bg-accent text-black px-6 py-2 font-label uppercase tracking-wider text-sm hover:bg-accent/90 disabled:opacity-50 flex items-center gap-2">
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {service ? 'Update' : 'Create'}
            </button>
        </form>
    )
}
