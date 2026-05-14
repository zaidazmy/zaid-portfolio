'use client'

import { createClient } from '@/lib/supabase/client'
import type { Service } from '@/types'
import { revalidateSite } from './revalidate'

export async function getAllServicesAdmin(): Promise<Service[]> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('sort_order', { ascending: true })
    if (error) throw error
    return data || []
}

export async function createService(service: Partial<Service>) {
    const supabase = createClient()
    const { error } = await supabase.from('services').insert(service)
    if (error) throw error
    await revalidateSite(['/', '/services'])
}

export async function updateService(id: string, service: Partial<Service>) {
    const supabase = createClient()
    const { error } = await supabase.from('services').update(service).eq('id', id)
    if (error) throw error
    await revalidateSite(['/', '/services'])
}

export async function deleteService(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('services').delete().eq('id', id)
    if (error) throw error
    await revalidateSite(['/', '/services'])
}

export async function toggleServicePublished(id: string, published: boolean) {
    const supabase = createClient()
    const { error } = await supabase.from('services').update({ published }).eq('id', id)
    if (error) throw error
    await revalidateSite(['/', '/services'])
}
