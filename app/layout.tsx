import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SC6000M - 3D Hyper Realistic Render',
  description: 'Denon DJ SC6000M Prime Media Player',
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
