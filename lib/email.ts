import { Resend } from 'resend'
import { ContactFormData } from '@/types'

function escapeHtml(value: string) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
}

export async function sendContactEmail(data: ContactFormData) {
    if (!process.env.RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY is not configured')
    }

    if (!process.env.CONTACT_EMAIL) {
        throw new Error('CONTACT_EMAIL is not configured')
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const safeData = {
        name: escapeHtml(data.name),
        email: escapeHtml(data.email),
        project_type: escapeHtml(data.project_type),
        budget: escapeHtml(data.budget),
        message: escapeHtml(data.message).replace(/\n/g, '<br />'),
    }

    return resend.emails.send({
        from: 'contact@zaidazmy.com',
        to: process.env.CONTACT_EMAIL,
        subject: `New inquiry: ${data.project_type} from ${data.name}`,
        html: `<div style="font-family: monospace; padding: 24px; background: #0C0C0C; color: #E8E0D0;">
      <h2 style="color: #E8B84B; margin-bottom: 24px;">New Portfolio Inquiry</h2>
      <p><strong style="color: #E8B84B;">Name:</strong> ${safeData.name}</p>
      <p><strong style="color: #E8B84B;">Email:</strong> ${safeData.email}</p>
      <p><strong style="color: #E8B84B;">Project Type:</strong> ${safeData.project_type}</p>
      <p><strong style="color: #E8B84B;">Timeline:</strong> ${safeData.budget}</p>
      <hr style="border: 1px solid #262626; margin: 24px 0;" />
      <p><strong style="color: #E8B84B;">Message:</strong></p>
      <p style="line-height: 1.6;">${safeData.message}</p>
    </div>`,
    })
}
