import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Motion } from '@/components/Rise'
import './globals.css'

const be = Be_Vietnam_Pro({ subsets: ['vietnamese', 'latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-be', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'FIND YOURSELF – Khám phá bản thân, kiến tạo tương lai', template: '%s | FIND YOURSELF' },
  description: 'Website giúp học sinh THCS và THPT khám phá tính cách qua trắc nghiệm MBTI, nhận ra thế mạnh, tìm hiểu nghề nghiệp và vẽ bản đồ ước mơ.',
}
export const viewport: Viewport = { themeColor: '#F8F7F2' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={be.variable} data-scroll-behavior="smooth">
      <body>
        <Motion>
          <Header />
          <main id="noi-dung">{children}</main>
          <Footer />
        </Motion>
      </body>
    </html>
  )
}
