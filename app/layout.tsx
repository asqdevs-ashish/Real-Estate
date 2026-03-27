import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'A² Properties | Premium Real Estate in Sohna',
  description: 'Invest in the future of Sohna with A² Properties. Premium residential plots, luxury floors, and commercial spaces in the heart of growth.',
  keywords: ['real estate', 'Sohna', 'luxury plots', 'investment', 'property', 'A Square Properties'],
  openGraph: {
    title: 'A² Properties | Premium Real Estate in Sohna',
    description: 'Premium Residential Plots & Luxury Floors in the Heart of Growth',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#121212',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
