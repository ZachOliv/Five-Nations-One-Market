import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { publicAssetPath } from '@/lib/public-asset-path'
import { EXHIBIT_TITLE } from '@/lib/timeline-data'
import { ExhibitProvider } from "@/components/exhibit/exhibit-provider"
import { Lightbox } from "@/components/exhibit/lightbox"
import { SiteNavigation } from "@/components/exhibit/site-navigation"
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: EXHIBIT_TITLE,
  description:
    'A historical exhibit on slogans, brand identity, and U.S. advertising from Ford, BMW, Toyota, Volvo, and Hyundai across a century.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: publicAssetPath('/icon-light-32x32.png'), media: '(prefers-color-scheme: light)' },
      { url: publicAssetPath('/icon-dark-32x32.png'), media: '(prefers-color-scheme: dark)' },
      { url: publicAssetPath('/icon.svg'), type: 'image/svg+xml' },
    ],
    apple: publicAssetPath('/apple-icon.png'),
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1f2a4d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <ExhibitProvider>
          <SiteNavigation />
          {children}
          <footer className="bg-charcoal py-8 text-sm text-white/70">
            <div className="exhibit-container flex flex-col gap-2 md:flex-row md:justify-between">
              <p className="font-serif italic text-white">Five Nations, One Market</p>
              <p>A Digital Humanities exhibit. Advertisements remain the property of their respective rights holders.</p>
            </div>
          </footer>
          <Lightbox />
        </ExhibitProvider>
        {process.env.NODE_ENV === 'production' && process.env.GITHUB_PAGES !== 'true' && <Analytics />}
      </body>
    </html>
  )
}
