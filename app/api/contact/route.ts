import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { sendContactEmail } from '@/lib/email'
import { createClient } from '@/lib/supabase/server'
import type { ContactFormData } from '@/types'

const contactSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    project_type: z.string().min(1),
    budget: z.string().min(1),
    message: z.string().min(20),
})

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const data = contactSchema.parse(body) as ContactFormData

        // Store in Supabase
        try {
            const supabase = await createClient()
            await supabase.from('contact_submissions').insert({
                name: data.name,
                email: data.email,
                project_type: data.project_type,
                budget: data.budget,
                message: data.message,
            })
        } catch {
            // Continue even if DB insert fails
        }

        // Send email
        try {
            await sendContactEmail(data)
        } catch {
            // Continue even if email fails
        }

        return NextResponse.json({ success: true })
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
