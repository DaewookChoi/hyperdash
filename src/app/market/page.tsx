'use client'

import { useMarketData } from '@/hooks/useHyperliquid'
import { FearGreedGauge } from '@/components/market/FearGreedGauge'
import { TopMarketsTable } from '@/components/market/TopMarketsTable'
import { MarketTicker } from '@/components/dashboard/MarketTicker'
import { RefreshCw } from 'lucide-react'

export default function MarketPage() {
  const { mids, meta, loading } = useMarketData()

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-[#e2e8f0]">시장 현황</h1>
        <div className="flex items-center gap-1.5 text-xs text-[#8b99b5]">
          {loading ? (
            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 pulse-dot" />
          )}
          실시간 업데이트
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div>
          <FearGreedGauge />
        </div>
        <div className="lg:col-span-2">
          <MarketTicker mids={mids} meta={meta} loading={loading} />
        </div>
      </div>

      <TopMarketsTable mids={mids} meta={meta} loading={loading} limit={50} />
    </div>
  )
}
