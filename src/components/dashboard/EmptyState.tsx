'use client'

import { useLocale } from '@/hooks/useLocale'
import { Search, Wallet } from 'lucide-react'
import { ReferralCTA } from './ReferralCTA'
import { MarketTicker } from './MarketTicker'
import { useMarketData } from '@/hooks/useHyperliquid'

export function EmptyState() {
  const { t } = useLocale()
  const { mids, meta, loading } = useMarketData()

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#1e2535] bg-[#161b27] p-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10 mb-4">
          <Search className="h-8 w-8 text-green-400" />
        </div>
        <h2 className="text-xl font-bold text-[#e2e8f0]">{t('portfolio.noAddress')}</h2>
        <p className="mt-2 max-w-sm text-sm text-[#8b99b5]">{t('portfolio.noAddressDesc')}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-[#8b99b5]">
          <Wallet className="h-3.5 w-3.5" />
          <span>MetaMask 또는 WalletConnect로 연결하거나 주소를 직접 입력하세요</span>
        </div>
      </div>

      {/* Market data still shown */}
      <MarketTicker mids={mids} meta={meta} loading={loading} />

      {/* Referral */}
      <ReferralCTA />
    </div>
  )
}
