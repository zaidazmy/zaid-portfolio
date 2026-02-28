import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
    try {
        const { slug } = await request.json()
        if (!slug || typeof slug !== 'string') {
            return NextResponse.json({ error: 'Invalid slug' }, { status: 400 })
        }

        const supabase = await createClient()
        await supabase.rpc('increment_blog_views', { post_slug: slug })

        return NextResponse.json({ success: true })
    } catch {
        return NextResponse.json({ error: 'Failed to increment views' }, { status: 500 })
    }
}
