'use client'

import { createClient } from '@/lib/supabase/client'
import type { SiteSettings } from '@/types'

const defaults: SiteSettings = {
    hero_headline: 'ZAID AZMY',
    hero_subtext: 'Building brands & campaigns that cut through noise.',
    availability_text: 'Available for work',
    meta_description: 'Creative strategist with ~6 years of experience in brand design, digital marketing, and creative team leadership.',
    open_to_work: 'true',
    blog_headline: 'Blog',
    blog_subtext: 'Ideas on branding, design, marketing, and the creative process.',
    resume_url: '',
}

export async function getSettings(): Promise<SiteSettings> {
    try {
        const supabase = createClient()
        const { data } = await supabase.from('site_settings').select('key, value')
        if (!data || data.length === 0) return defaults
        const settings = { ...defaults }
        data.forEach((row: { key: string; value: string }) => {
            if (row.key in settings) {
                (settings as Record<string, string>)[row.key] = row.value
            }
        })
        return settings
    } catch {
        return defaults
    }
}

export async function updateSetting(key: string, value: string) {
    const supabase = createClient()
    const { error } = await supabase
        .from('site_settings')
        .upsert({ key, value }, { onConflict: 'key' })
    if (error) throw error
}
