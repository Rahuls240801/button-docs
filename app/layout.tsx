import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Button Component Documentation',
  description: 'Complete documentation for the Button component',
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

