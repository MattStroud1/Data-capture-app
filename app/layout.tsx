import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Design Your Perfect City',
  description: 'Help us understand your preferences to create better urban spaces',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">{children}</body>
    </html>
  )
}
