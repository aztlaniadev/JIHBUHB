import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Acode Lab - Plataforma de Desenvolvimento Colaborativo',
  description: 'Conectando desenvolvedores através de fórum Q&A, rede social e marketplace freelancer',
  keywords: 'desenvolvimento, programação, fórum, freelancer, rede social, desenvolvedores',
  authors: [{ name: 'Acode Lab Team' }],
  creator: 'Acode Lab',
  publisher: 'Acode Lab',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Acode Lab - Plataforma de Desenvolvimento Colaborativo',
    description: 'Conectando desenvolvedores através de fórum Q&A, rede social e marketplace freelancer',
    url: 'https://acodelab.com',
    siteName: 'Acode Lab',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Acode Lab - Plataforma de Desenvolvimento Colaborativo',
    description: 'Conectando desenvolvedores através de fórum Q&A, rede social e marketplace freelancer',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  )
}