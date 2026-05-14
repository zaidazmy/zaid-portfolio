import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import type { Service } from '@/types'

export async function getServices(): Promise<Service[]> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('services')
            .select('*')
            .eq('published', true)
            .order('sort_order', { ascending: true })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

// Hardcoded fallback
export function getDefaultServices(): Service[] {
    return [
        { id: '1', title: 'Brand Identity Design', description: 'Complete brand identity systems including logo design, color palettes, typography, and brand guidelines that create lasting impressions.', deliverables: ['Logo Design', 'Color Palette', 'Typography System', 'Brand Guidelines', 'Stationery Design'], price_label: 'From $300', icon: '🎨', published: true, sort_order: 1 },
        { id: '2', title: 'Digital Marketing Strategy', description: 'Data-driven marketing strategies that connect your brand with the right audience through targeted campaigns and content.', deliverables: ['Market Research', 'Campaign Strategy', 'Content Calendar', 'KPI Framework', 'Monthly Reports'], price_label: 'From $250', icon: '📊', published: true, sort_order: 2 },
        { id: '3', title: 'UI/UX Design', description: 'User-centered digital experiences designed in Figma — from wireframes to high-fidelity prototypes that look and feel premium.', deliverables: ['User Research', 'Wireframes', 'High-Fi Mockups', 'Interactive Prototype', 'Design System'], price_label: 'From $400', icon: '💻', published: true, sort_order: 3 },
        { id: '4', title: 'Creative Direction', description: 'End-to-end creative leadership for campaigns and projects — from concept development to final delivery.', deliverables: ['Creative Strategy', 'Concept Development', 'Art Direction', 'Team Coordination', 'Quality Assurance'], price_label: 'Custom quote', icon: '🎯', published: true, sort_order: 4 },
        { id: '5', title: 'Motion & Video', description: 'Dynamic motion graphics and video editing that bring stories to life — from social media clips to full campaign videos.', deliverables: ['Motion Graphics', 'Video Editing', 'Social Media Content', 'Animation', 'Color Grading'], price_label: 'From $200', icon: '🎬', published: true, sort_order: 5 },
        { id: '6', title: 'Consulting & Workshops', description: 'Hands-on consulting sessions and workshops on branding, design systems, productivity, and creative workflows.', deliverables: ['1-on-1 Consulting', 'Team Workshops', 'Design Audits', 'Process Optimization', 'Training Materials'], price_label: 'From $150', icon: '🧠', published: true, sort_order: 6 },
    ]
}

// Admin
export async function getAllServicesAdmin(): Promise<Service[]> {
    try {
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('services')
            .select('*')
            .order('sort_order', { ascending: true })
        if (error) throw error
        return data || []
    } catch {
        return []
    }
}

export async function createService(serviceData: Partial<Service>) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('services')
        .insert(serviceData)
        .select()
        .single()
    if (error) throw error
    return data
}

export async function updateService(id: string, serviceData: Partial<Service>) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('services')
        .update(serviceData)
        .eq('id', id)
        .select()
        .single()
    if (error) throw error
    return data
}

export async function deleteService(id: string) {
    const supabase = await createClient()
    const { error } = await supabase.from('services').delete().eq('id', id)
    if (error) throw error
}

export async function toggleServicePublished(id: string, published: boolean) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('services')
        .update({ published })
        .eq('id', id)
    if (error) throw error
}
