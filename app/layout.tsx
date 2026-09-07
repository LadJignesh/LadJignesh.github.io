import type { Metadata } from 'next'
import './globals.css'
import ClientShell from '@/components/ClientShell'

export const metadata: Metadata = {
  title: 'Jignesh Lad — AI Product Builder & Engineer',
  description:
    'Ireland-based product engineer building practical AI systems, automation platforms, web applications, and native mobile products.',
  authors: [{ name: 'Jignesh Lad' }],
  openGraph: {
    title: 'Jignesh Lad — AI Product Builder & Engineer',
    description: 'Useful technology, thoughtfully built. Explore selected AI, automation, web, and mobile products.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#070b09" />
      </head>
      <body><ClientShell>{children}</ClientShell></body>
    </html>
  )
}
