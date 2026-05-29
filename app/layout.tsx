import type { Metadata } from 'next'
import { DM_Sans, Syne, JetBrains_Mono } from 'next/font/google'
import ScrollReset from '@/components/ScrollReset'
import './globals.css'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

const syne = Syne({
  variable: '--font-syne',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains',
  subsets: ['latin'],
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Ananta Viryadiva | AI Engineer',
  description:
    'AI Engineer specializing in LLM-powered systems, RAG pipelines, and ERP integration. View projects and get in touch.',
  openGraph: {
    title: 'Ananta Viryadiva | AI Engineer',
    description:
      'AI Engineer specializing in LLM-powered systems, RAG pipelines, and ERP integration.',
    images: ['/ananta.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ananta Viryadiva | AI Engineer',
    description: 'AI Engineer specializing in LLM-powered systems, RAG pipelines, and ERP integration.',
    images: ['/ananta.jpg'],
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
      className={`dark ${dmSans.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md antialiased">
        <ScrollReset />
        {children}
      </body>
    </html>
  )
}
