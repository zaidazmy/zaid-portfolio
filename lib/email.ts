import { Resend } from 'resend'
import { ContactFormData } from '@/types'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendContactEmail(data: ContactFormData) {
    return resend.emails.send({
        from: 'contact@zaidazmy.com',
        to: process.env.CONTACT_EMAIL!,
        subject: `New inquiry: ${data.project_type} from ${data.name}`,
        html: `<div style="font-family: monospace; padding: 24px; background: #0C0C0C; color: #E8E0D0;">
      <h2 style="color: #E8B84B; margin-bottom: 24px;">New Portfolio Inquiry</h2>
      <p><strong style="color: #E8B84B;">Name:</strong> ${data.name}</p>
      <p><strong style="color: #E8B84B;">Email:</strong> ${data.email}</p>
      <p><strong style="color: #E8B84B;">Project Type:</strong> ${data.project_type}</p>
      <p><strong style="color: #E8B84B;">Budget:</strong> ${data.budget}</p>
      <hr style="border: 1px solid #262626; margin: 24px 0;" />
      <p><strong style="color: #E8B84B;">Message:</strong></p>
      <p style="line-height: 1.6;">${data.message}</p>
    </div>`,
    })
}
