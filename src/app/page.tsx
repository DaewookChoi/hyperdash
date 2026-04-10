'use client'

import { useActiveAddress } from '@/store/app'
import { usePortfolio } from '@/hooks/useHyperliquid'
import { PortfolioSummaryCards } from '@/components/dashboard/PortfolioSummaryCards'
import { AssetPieChart } from '@/components/dashboard/AssetPieChart'
import { PositionsTable } from '@/components/dashboard/PositionsTable'
import { MarketTicker } from '@/components/dashboard/MarketTicker'
import { ReferralCTA } from '@/components/dashboard/ReferralCTA'
import { EmptyState } from '@/components/dashboard/EmptyState'
import { RefreshCw, Clock } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export default function DashboardPage() {
  const address = useActiveAddress()
  const { portfolio, openOrders, loading, error, refetch, lastUpdated, mids, meta } = usePortfolio(address)

  if (!address) {
    return <EmptyState />
  }

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-[#e2e8f0]">포트폴리오</h1>
          {lastUpdated && (
            <div className="mt-0.5 flex items-center gap-1 text-xs text-[#8b99b5]">
              <Clock className="h-3 w-3" />
              <span>업데이트: {lastUpdated.toLocaleTimeString('ko-KR')}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-green-400 pulse-dot ml-1" />
            </div>
          )}
        </div>
        <button
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg border border-[#1e2535] bg-[#161b27] px-3 py-1.5 text-xs text-[#8b99b5] hover:border-[#2a3352] hover:text-[#e2e8f0] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          새로고침
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
          <strong>오류:</strong> {error}
        </div>
      )}

      {/* Summary cards */}
      <PortfolioSummaryCards portfolio={portfolio} loading={loading} />

      {/* Charts + positions */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PositionsTable
            positions={portfolio?.positions ?? []}
            loading={loading}
            compact
          />
        </div>
        <div>
          <AssetPieChart portfolio={portfolio} />
        </div>
      </div>

      {/* Market data */}
      <MarketTicker mids={mids} meta={meta} loading={loading} />

      {/* Referral */}
      <ReferralCTA />
    </div>
  )
}
