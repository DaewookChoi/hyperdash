'use client'

import { useActiveAddress } from '@/store/app'
import { usePortfolio } from '@/hooks/useHyperliquid'
import { SpotBalances } from '@/components/defi/SpotBalances'
import { StakingCard } from '@/components/defi/StakingCard'
import { ReferralCTA } from '@/components/dashboard/ReferralCTA'
import { EmptyState } from '@/components/dashboard/EmptyState'
import { RefreshCw } from 'lucide-react'

export default function DefiPage() {
  const address = useActiveAddress()
  const { spotBalances, mids, loading, error, refetch } = usePortfolio(address)

  const hypeBalance = spotBalances?.balances?.find((b) => b.coin === 'HYPE')
  const hypePrice = mids['HYPE'] ? parseFloat(mids['HYPE']) : 0

  if (!address) return <EmptyState />

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-[#e2e8f0]">DeFi 포지션</h1>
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

      <div className="grid gap-5 lg:grid-cols-2">
        <StakingCard
          hypeBalance={hypeBalance ? parseFloat(hypeBalance.total) : 0}
          hypePrice={hypePrice}
        />
        <SpotBalances spotBalances={spotBalances} mids={mids} loading={loading} />
      </div>

      <ReferralCTA />
    </div>
  )
}
