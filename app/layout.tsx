import type { Metadata, Viewport } from 'next'
import { Figtree, Caprasimo } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// next/font self-hosts these at build time — no runtime request to
// fonts.googleapis.com, which matters on the connections this audience has.
const figtree = Figtree({
  subsets: ['latin', 'latin-ext'], // latin-ext covers Vietnamese diacritics
  weight: ['400', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
})

// Weight 400 only — Caprasimo ships one cut. Requesting or applying a bold
// weight produces a synthetic bold. Latin only: Amharic and Simplified
// Chinese headings fall through to the system stack.
const caprasimo = Caprasimo({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AVENUE — Pathways for Change',
  description:
    "There's help near you. Tell us what you're facing and we'll find it together — verified local programs, checked by a person, with no account needed.",
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#f5ead8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${caprasimo.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
