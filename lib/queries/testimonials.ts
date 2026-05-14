import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import type { Testimonial } from '@/types'

export async function getTestimonials(): Promise<Testimonial[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('testimonials')
            .select('*')
            .eq('published', true)
            .order('sort_order', { ascending: true })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function getAllTestimonialsAdmin(): Promise<Testimonial[]> {
    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('testimonials')
            .select('*')
            .order('sort_order', { ascending: true })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function createTestimonial(data: Partial<Testimonial>) {
    const supabase = await createClient()
    const { data: result, error } = await supabase
        .from('testimonials')
        .insert(data)
        .select()
        .single()
    if (error) throw error
    return result
}

export async function updateTestimonial(id: string, data: Partial<Testimonial>) {
    const supabase = await createClient()
    const { data: result, error } = await supabase
        .from('testimonials')
        .update(data)
        .eq('id', id)
        .select()
        .single()
    if (error) throw error
    return result
}

export async function deleteTestimonial(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('testimonials').delete().eq('id', id)
    if (error) throw error
}
