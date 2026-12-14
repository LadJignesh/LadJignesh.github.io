import type { Metadata, Viewport } from 'next'
import './globals.css'

const title = 'Jignesh Lad | Technology & AI Consulting | Sligo, Ireland'
const description = 'Technology and AI consulting for small and mid-sized businesses. Jignesh Lad helps teams choose software, automate workflows and build AI tools in Sligo, Ireland.'

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Jignesh Lad' }],
  openGraph: { title, description, type: 'website' },
  other: { 'page-type': 'service', 'site-kind': 'other' },
}

export const viewport: Viewport = { themeColor: '#f9fafc' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service">
      <body>{children}</body>
    </html>
  )
}
