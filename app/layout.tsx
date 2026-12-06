import Navbar from '@/components/Navbar'
import './globals.css'
import type { Metadata } from 'next'
// import Store from '@/Context/store'

export const metadata: Metadata = {
  title: 'Gift Danladi',
  description: 'This is Gift Danladi official website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans px-10 md:px-20 pt-7 h-screen bg-[#F2F5F9] dark:bg-[#1d232a]">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
