import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getMetadataBase } from '@/lib/seo'
import { getNav } from '@/lib/nav'
import { asset, site } from '@/lib/site'
import './globals.css'

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
})

const title = `${site.shortName} - ${site.city}`
const description = `${site.fullTitle} (${site.shortName}), ${site.dateLine}, ${site.place}.`

// Picture shown beside a link to the site in chat apps and on social networks (not the video still).
const shareImage = site.shareImage
  ? [{ url: site.shareImage, width: 1200, height: 630, alt: title }]
  : [{ url: site.hero.image || '/brand/logo.png' }]

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: { default: title, template: `%s | ${site.shortName}` },
  description,
  icons: { icon: asset('/brand/favicon.svg') },
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.shortName,
    title,
    description,
    images: shareImage,
  },
  twitter: { card: site.shareImage ? 'summary_large_image' : 'summary', title, description, images: [shareImage[0].url] },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${roboto.variable} flex min-h-screen flex-col antialiased`}>
        <Header nav={getNav()} homeLabel={site.shortName} />
        <main className="mt-20 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
