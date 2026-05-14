import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
    try {
        const { slug } = await request.json()
        if (!slug || typeof slug !== 'string') {
            return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })
        }

        try {
            const supabase = await createClient()
            const { error } = await supabase.rpc('increment_blog_views', { post_slug: slug })
            if (error) throw error
        } catch {
            return NextResponse.json({ success: false, tracked: false }, { status: 202 })
        }

        return NextResponse.json({ success: true, tracked: true })
    } catch (error) {
        console.error('[BLOG_VIEWS] Failed to increment views:', error)
        return NextResponse.json({ error: 'Failed to increment views' }, { status: 500 })
    }
}
