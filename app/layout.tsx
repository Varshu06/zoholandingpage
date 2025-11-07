import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Triway Technologies - Zoho Partner UAE | Digital Transformation Experts',
  description: 'Official Zoho partner delivering Zoho consulting, implementation, and support for UAE businesses. Drive digital transformation with certified Zoho experts.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

