import type { Metadata } from 'next'
import { Space_Grotesk, Fraunces, Inter, JetBrains_Mono } from 'next/font/google'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { KonamiProvider } from '@/components/layout/KonamiProvider'
import { siteUrl } from '@/lib/content/site'
import './globals.css'

import { CustomCursorWrapper as CustomCursor } from '@/components/layout/CustomCursorWrapper'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s · Zaid Azmy',
    default: 'Zaid Azmy — Designer: Brand, UI & Learning Materials',
  },
  description:
    'I design the things organizations use to teach, explain, and represent themselves — brand systems, learning materials, and interfaces. Shipped a product localized into 8 languages; design lead for national-scale events.',
  keywords: [
    'instructional designer', 'learning experience design', 'curriculum design',
    'UI designer', 'product designer', 'brand identity', 'UX design', 'Figma',
    'design systems', 'localization', 'Colombo', 'Sri Lanka', 'Zaid Azmy',
  ],
  authors: [{ name: 'Zaid Azmy' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Zaid Azmy — Designer: Brand, UI & Learning Materials',
    description:
      'Brand systems, learning materials and interfaces. Shipped a product localized into 8 languages; design lead for national-scale events.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Zaid Azmy',
    url: '/',
    images: [{ url: '/images/hero-banner.jpg', width: 1672, height: 941, alt: 'Zaid Azmy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zaid Azmy — Designer: Brand, UI & Learning Materials',
    description:
      'I design the things organizations use to teach, explain, and represent themselves.',
    creator: '@1zaidazmy',
    images: ['/images/hero-banner.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bg text-text font-body antialiased">
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <KonamiProvider />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
