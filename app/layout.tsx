import type { Metadata } from 'next'
import { Syne, Lora, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import ScrollProgress from './components/ui/ScrollProgress'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
  style: ['normal', 'italic'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Özgür KOÇER — Digital Artisan',
  description:
    'Software developer and master barber. I build reliable digital products with the same precision and care I bring to the chair.',
  keywords: [
    'software developer',
    'web development',
    'Next.js',
    'barber',
    'Turkey',
    'Digital Artisan',
  ],
  authors: [{ name: 'Özgür KOÇER' }],
  openGraph: {
    title: 'Özgür KOÇER — Digital Artisan',
    description: 'Software developer & master barber. Code and craft — both done with intent.',
    type: 'website',
    locale: 'tr_TR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      className={`${syne.variable} ${lora.variable} ${jetbrainsMono.variable}`}
    >
      <body
        className="bg-charcoal text-parchment font-display antialiased"
        style={{ backgroundColor: '#1a1916', color: '#f5efe6' }}
      >
        <ScrollProgress />
        {children}
      </body>
    </html>
  )
}
