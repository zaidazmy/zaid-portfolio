import { createClient } from '@/lib/supabase/server'
import { createPublicClient } from '@/lib/supabase/public'
import type { SiteSettings } from '@/types'

const defaultSettings: SiteSettings = {
    hero_headline: 'ZAID AZMY',
    hero_subtext: 'Building brands & campaigns that cut through noise.',
    open_to_work: 'true',
    availability_text: 'Available for work',
    resume_url: '',
    meta_description: 'Creative strategist with ~6 years of experience in brand design, digital marketing, and creative team leadership.',
    blog_headline: 'Thoughts & Perspectives',
    blog_subtext: 'Ideas on branding, design, marketing, and the creative process.',
}

export async function getSettings(): Promise<SiteSettings> {
    try {
        const supabase = createPublicClient()
        const { data, error } = await supabase
            .from('site_settings')
            .select('key, value')
        if (error) throw error
        if (!data || data.length === 0) return defaultSettings

        const settings = { ...defaultSettings }
        data.forEach((row: { key: string; value: string }) => {
            if (row.key in settings) {
                (settings as Record<string, string>)[row.key] = row.value
            }
        })
        return settings
    } catch {
        return defaultSettings
    }
}

export async function updateSetting(key: string, value: string) {
    const supabase = await createClient()
    const { error } = await supabase
        .from('site_settings')
        .upsert({ key, value }, { onConflict: 'key' })
    if (error) throw error
}
