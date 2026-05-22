import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Incident Checklist Enforcer — Ensure incident response steps are actually completed',
  description: 'Real-time incident tracking with enforced checklist workflows and automated post-mortem generation for SRE teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ec8f1ec8-16ca-4c14-86a4-9cd52edd1779"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
