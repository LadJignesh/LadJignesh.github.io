import type { Metadata, Viewport } from 'next'
import './globals.css'

const title = 'Jignesh Lad | AI Consulting & Engineering'
const description = 'Jignesh Lad is an Ireland-based software engineer working on AI consulting, workflow automation, and forward-deployed engineering.'

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Jignesh Lad' }],
  openGraph: { title, description, type: 'website' },
  other: { 'page-type': 'service', 'site-kind': 'other' },
}

export const viewport: Viewport = { themeColor: '#f5f7fb' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service">
      <body>{children}</body>
    </html>
  )
}
