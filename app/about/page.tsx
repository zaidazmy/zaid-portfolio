import type { Metadata } from 'next'
import { AboutClient } from './AboutClient'

export const metadata: Metadata = {
    title: 'About',
    description:
        'Zaid Azmy — designer of brand systems, learning materials and interfaces. Designing since 2015, professional since 2024. Open to design roles from March 2027, Colombo or fully remote.',
}

export default function AboutPage() {
    return <AboutClient />
}
