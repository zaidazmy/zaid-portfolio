'use client'

import { createClient } from '@/lib/supabase/client'
import type { Testimonial } from '@/types'
import { revalidateSite } from './revalidate'

export async function getAllTestimonialsAdmin(): Promise<Testimonial[]> {
    const supabase = createClient()
    const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('sort_order', { ascending: true })
    if (error) throw error
    return data || []
}

export async function createTestimonial(testimonial: Partial<Testimonial>) {
    const supabase = createClient()
    const { error } = await supabase.from('testimonials').insert(testimonial)
    if (error) throw error
    await revalidateSite(['/'])
}

export async function updateTestimonial(id: string, testimonial: Partial<Testimonial>) {
    const supabase = createClient()
    const { error } = await supabase.from('testimonials').update(testimonial).eq('id', id)
    if (error) throw error
    await revalidateSite(['/'])
}

export async function deleteTestimonial(id: string) {
    const supabase = createClient()
    const { error } = await supabase.from('testimonials').delete().eq('id', id)
    if (error) throw error
    await revalidateSite(['/'])
}
