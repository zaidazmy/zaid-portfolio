'use client'

import { useState, useEffect } from 'react'

import { Trash2, Plus } from 'lucide-react'
import { getAllServicesAdmin, deleteService, toggleServicePublished } from '@/lib/queries/admin/services'
import { ServiceForm } from '@/components/admin/ServiceForm'
import type { Service } from '@/types'

export default function AdminServicesPage() {
    const [services, setServices] = useState<Service[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editing, setEditing] = useState<Service | undefined>()

    useEffect(() => { loadServices() }, [])

    async function loadServices() {
        const data = await getAllServicesAdmin()
        setServices(data)
        setLoading(false)
    }

    async function handleTogglePublished(id: string, published: boolean) {
        await toggleServicePublished(id, !published)
        setServices(services.map((s) => s.id === id ? { ...s, published: !published } : s))
    }

    async function handleDelete(id: string) {
        if (!confirm('Delete this service?')) return
        await deleteService(id)
        setServices(services.filter((s) => s.id !== id))
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="font-display text-4xl text-text">Services</h1>
                <button onClick={() => { setEditing(undefined); setShowForm(true) }} className="flex items-center gap-2 bg-accent text-black px-4 py-2 font-label uppercase tracking-wider text-xs hover:bg-accent/90">
                    <Plus className="w-4 h-4" /> Add Service
                </button>
            </div>

            {showForm && (
                <div className="bg-surface border border-border p-6 mb-8">
                    <ServiceForm service={editing} onClose={() => { setShowForm(false); loadServices() }} />
                </div>
            )}

            {loading ? (
                <div className="space-y-3">{[1, 2, 3].map(i => <div key={i} className="skeleton h-16 w-full" />)}</div>
            ) : services.length === 0 ? (
                <p className="text-muted font-body text-sm py-12 text-center">No services yet.</p>
            ) : (
                <div className="space-y-2">
                    {services.map((service) => (
                        <div key={service.id} className="flex items-center gap-4 bg-surface border border-border p-4">
                            <span className="text-2xl">{service.icon || '✦'}</span>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-body text-sm text-text">{service.title}</h3>
                                <span className="font-label text-[10px] text-accent">{service.price_label}</span>
                            </div>
                            <button
                                onClick={() => handleTogglePublished(service.id, service.published)}
                                className={`px-3 py-1 font-label text-[10px] uppercase tracking-wider ${service.published ? 'bg-green-400/20 text-green-400' : 'bg-surface-2 text-muted'}`}
                            >
                                {service.published ? 'Published' : 'Draft'}
                            </button>
                            <button onClick={() => { setEditing(service); setShowForm(true) }} className="font-label text-[10px] text-muted hover:text-accent uppercase tracking-wider">Edit</button>
                            <button onClick={() => handleDelete(service.id)} className="text-muted hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
