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
    default: 'Zaid Azmy — AI Consultant & Growth Strategist',
  },
  description:
    'AI consultant, growth strategist and founder of Hira. I help businesses grow with AI — automating workflows, shipping products, and building brands that move people. Design × strategy × automation.',
  keywords: [
    'AI consultant', 'growth strategist', 'AI automation', 'workflow automation',
    'brand strategy', 'Hira', 'Ma\'thurat Global', 'Sri Lanka', 'Zaid Azmy',
  ],
  authors: [{ name: 'Zaid Azmy' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Zaid Azmy — AI Consultant & Growth Strategist',
    description:
      'Founder of Hira. Helping businesses grow with AI — workflows, automation, products and brand. Design × strategy × systems.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Zaid Azmy',
    url: '/',
    images: [{ url: '/images/hero-banner.jpg', width: 1672, height: 941, alt: 'Zaid Azmy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zaid Azmy — AI Consultant & Growth Strategist',
    description: 'Founder of Hira. Helping businesses grow with AI.',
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
