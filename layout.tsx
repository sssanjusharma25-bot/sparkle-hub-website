import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Manrope } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { company } from '@/lib/site'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
  weight: '400',
  style: ['italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: 'Sparkle Hub Services Ltd | Commercial Cleaning & Community Support in Birmingham',
    template: '%s | Sparkle Hub Services Ltd',
  },
  description:
    'Birmingham-based commercial, office, communal area and deep cleaning, non-regulated community support and staffing services for councils, housing associations, schools and businesses across the West Midlands.',
  keywords: [
    'cleaning company Birmingham',
    'commercial cleaning West Midlands',
    'communal area cleaning',
    'office cleaning Birmingham',
    'deep cleaning',
    'housing association cleaning',
    'council cleaning contractor',
    'community support Birmingham',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: company.name,
    images: ['/images/hero-office.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f2440',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${instrument.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
