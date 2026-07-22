import type { Metadata } from 'next'
import { AboutClient } from './AboutClient'

export const metadata: Metadata = {
    title: 'About',
    description:
        'Zaid Azmy — AI consultant, growth strategist and founder of Hira. Eleven years turning complex ideas into products and brands, now with AI in every workflow.',
}

export default function AboutPage() {
    return <AboutClient />
}
