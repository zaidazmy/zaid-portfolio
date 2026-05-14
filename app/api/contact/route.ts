import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendContactEmail } from '@/lib/email'
import { createClient } from '@/lib/supabase/server'
import type { ContactFormData } from '@/types'

const contactSchema = z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    project_type: z.string().trim().min(1).max(120),
    budget: z.string().trim().min(1).max(120),
    message: z.string().trim().min(20).max(5000),
})

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const data = contactSchema.parse(body) as ContactFormData

        let stored = false
        let emailed = false

        try {
            const supabase = await createClient()
            const { error } = await supabase.from('contact_submissions').insert({
                name: data.name,
                email: data.email,
                project_type: data.project_type,
                budget: data.budget,
                message: data.message,
            })
            if (error) throw error
            stored = true
        } catch (error) {
            console.error('[CONTACT] Supabase insert failed:', error)
        }

        try {
            await sendContactEmail(data)
            emailed = true
        } catch (error) {
            console.error('[CONTACT] Email send failed:', error)
        }

        if (!stored && !emailed) {
            return NextResponse.json(
                { error: 'Message could not be delivered. Please email directly.' },
                { status: 503 }
            )
        }

        return NextResponse.json({ success: true, stored, emailed })
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: 'Invalid form data', details: error.issues },
                { status: 400 }
            )
        }
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
