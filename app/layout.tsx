import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, DM_Sans } from 'next/font/google'
import { Footer } from '@/components/layout/Footer'
import { Marquee } from '@/components/layout/Marquee'
import { Navbar } from '@/components/layout/Navbar'
import { site } from '@/lib/site'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap' })
const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Coin Electricals — Switches, sockets & lighting since 1989',
    template: '%s | Coin Electricals',
  },
  description:
    'Coin Electricals makes Artize modular switches, sockets, designer plates, Atrio smart magnetic lights and Coin LED lighting in Delhi since 1989.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    title: 'Coin Electricals — TRUECURRENT.',
    description: 'Precision switches, sockets & lighting for homes built to last generations.',
    images: ['/products/artize-switches.png'],
  },
}

export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${barlow.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-coin px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Marquee />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
