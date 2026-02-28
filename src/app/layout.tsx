import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Wyoming Korean Community | 와이오밍 한인 커뮤니티',
  description:
    'The hub for Korean Americans living in Wyoming. Find events, connect with community members, and share in our forum.',
  keywords: 'Wyoming, Korean community, 와이오밍, 한인, events, forum',
  openGraph: {
    title: 'Wyoming Korean Community',
    description: 'Your hub for Korean life in Wyoming',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main style={{ minHeight: 'calc(100vh - var(--nav-height))' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
