import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Noto_Serif } from 'next/font/google'
import './globals.css'

const serif = Noto_Serif({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  variable: '--font-serif-vn',
})
const sans = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-vn',
})

export const metadata: Metadata = {
  title: 'Bảo tàng những cuộc cải cách của vua Lê Thánh Tông',
  description:
    'Bảo tàng số 3D: tham quan sảnh chính và 5 gian trưng bày về thân thế, cải cách hành chính, Luật Hồng Đức, quân đội, kinh tế – văn hóa – giáo dục thời vua Lê Thánh Tông.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1c110c',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${serif.variable} ${sans.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
