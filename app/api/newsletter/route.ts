import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'

const newsletterSchema = z.object({
    email: z.string().trim().email().max(254),
})

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { email } = newsletterSchema.parse(body)
        const supabase = await createClient()

        const { error } = await supabase
            .from('newsletter_subscribers')
            .insert({ email })

        if (error && error.code !== '23505') throw error

        return NextResponse.json({ success: true })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Please enter a valid email address.' },
                { status: 400 }
            )
        }

        console.error('[NEWSLETTER] Subscribe failed:', error)
        return NextResponse.json(
            { error: 'Subscription could not be saved right now.' },
            { status: 503 }
        )
    }
}
