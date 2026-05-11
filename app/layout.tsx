import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Track AI Costs Per Customer | AI Prompt Cost Tracker',
  description: 'Monitor and alert on AI API costs broken down by individual users. Built for SaaS founders using OpenAI and Anthropic APIs.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2f0b7641-dc86-4b2d-8251-e79bc5c74e08"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
