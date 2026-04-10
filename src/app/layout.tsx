import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/layout/Providers'
import { AppShell } from '@/components/layout/AppShell'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'HyperDash — Hyperliquid 통합 대시보드',
  description: 'Hyperliquid 생태계 전체를 한 화면에서. 포지션, DeFi, 스테이킹, 시장 데이터.',
  keywords: ['Hyperliquid', 'HyperDash', 'DeFi', 'dashboard', 'portfolio', 'trading'],
  openGraph: {
    title: 'HyperDash',
    description: 'Hyperliquid 통합 DeFi 대시보드',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full bg-[#0d0f14] text-[#e2e8f0] antialiased">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  )
}
