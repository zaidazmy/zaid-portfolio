import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { Bebas_Neue, Playfair_Display, DM_Mono, Space_Mono } from 'next/font/google'
import { LoadingScreen } from '@/components/layout/LoadingScreen'
import { ScrollProgress } from '@/components/layout/ScrollProgress'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { KonamiProvider } from '@/components/layout/KonamiProvider'
import './globals.css'

const CustomCursor = dynamic(
  () => import('@/components/layout/CustomCursor').then(m => m.CustomCursor),
  { ssr: false }
)

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmMono = DM_Mono({
  weight: ['300', '400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    template: '%s | Zaid Azmy',
    default: 'Zaid Azmy — Creative Strategist & Brand Communicator',
  },
  description:
    'Creative strategist with ~6 years of experience in brand design, digital marketing, and creative team leadership. Building brands & campaigns that cut through noise.',
  openGraph: {
    title: 'Zaid Azmy — Creative Strategist & Brand Communicator',
    description:
      'Creative strategist with ~6 years of experience in brand design, digital marketing, and creative team leadership.',
    type: 'website',
    locale: 'en_US',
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
      className={`${bebas.variable} ${playfair.variable} ${dmMono.variable} ${spaceMono.variable}`}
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
