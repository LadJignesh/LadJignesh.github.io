import type { Metadata, Viewport } from 'next'
import './globals.css'

const title = 'Jignesh Lad | Senior Full-Stack Engineer & AI Implementation'
const description = 'Jignesh Lad is a senior full-stack engineer in Sligo, Ireland, building AI assistants, workflow automations, and business applications for SMEs.'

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
