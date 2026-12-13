import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = {
  title: 'ASOPROVARIGUIES | Cacao de El Carmen de Chucurí, Santander',
  description: 'Cacao de origen cultivado por las familias de El Carmen de Chucurí, Santander. Conoce nuestra tierra y cotiza directo con ASOPROVARIGUIES.',
  openGraph: {
    title: 'ASOPROVARIGUIES | Cacao de origen Chucurí',
    description: 'Del corazón de Santander, el cacao que enamora.',
    locale: 'es_CO',
    type: 'website',
  },
}

export const viewport: Viewport = { themeColor: '#2B1810', colorScheme: 'light' }

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ASOPROVARIGUIES',
  description: 'Asociación de productores de cacao de El Carmen de Chucurí, Santander, Colombia.',
  address: { '@type': 'PostalAddress', addressLocality: 'El Carmen de Chucurí', addressRegion: 'Santander', addressCountry: 'CO' },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es" className={`${fraunces.variable} ${dmSans.variable} bg-background`}><body className="antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
