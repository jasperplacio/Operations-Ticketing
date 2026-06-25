import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'TicketFlow — Modern Support Desk',
  description: 'Manage and resolve support tickets with ease',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full" style={{ fontFamily: "var(--font-poppins, 'Poppins', sans-serif)" }}>
        {children}
      </body>
    </html>
  )
}
