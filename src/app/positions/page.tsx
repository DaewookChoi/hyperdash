'use client'

import { useActiveAddress } from '@/store/app'
import { usePortfolio } from '@/hooks/useHyperliquid'
import { PositionsTable } from '@/components/dashboard/PositionsTable'
import { OpenOrdersTable } from '@/components/trading/OpenOrdersTable'
import { FillsTable } from '@/components/trading/FillsTable'
import { EmptyState } from '@/components/dashboard/EmptyState'
import { RefreshCw } from 'lucide-react'

export default function PositionsPage() {
  const address = useActiveAddress()
  const { portfolio, openOrders, recentFills, loading, error, refetch } = usePortfolio(address)

  if (!address) return <EmptyState />

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-[#e2e8f0]">트레이딩 포지션</h1>
        <button
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg border border-[#1e2535] bg-[#161b27] px-3 py-1.5 text-xs text-[#8b99b5] hover:border-[#2a3352] hover:text-[#e2e8f0] transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          새로고침
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      <PositionsTable positions={portfolio?.positions ?? []} loading={loading} />
      <OpenOrdersTable orders={openOrders} loading={loading} />
      <FillsTable fills={recentFills} loading={loading} limit={20} />
    </div>
  )
}
