'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatPct, cn } from '@/lib/utils'
import type { AllMids, MetaAndAssetCtxs } from '@/types'
import { BarChart2, TrendingUp, TrendingDown } from 'lucide-react'

const TOP_COINS = ['BTC', 'ETH', 'HYPE', 'SOL', 'BNB', 'ARB']

interface Props {
  mids: AllMids
  meta: MetaAndAssetCtxs | null
  loading: boolean
}

export function MarketTicker({ mids, meta, loading }: Props) {
  const { t } = useLocale()

  const coins = TOP_COINS.filter((coin) => mids[coin])

  const getChange = (coin: string): number => {
    if (!meta) return 0
    const idx = meta.universe.findIndex((u) => u.name === coin)
    if (idx === -1) return 0
    const ctx = meta.assetCtxs[idx]
    if (!ctx?.prevDayPx || !ctx?.markPx) return 0
    const prev = parseFloat(ctx.prevDayPx)
    const cur = parseFloat(ctx.markPx)
    if (prev === 0) return 0
    return ((cur - prev) / prev) * 100
  }

  return (
    <Card>
      <CardHeader
        title={t('market.topCoins')}
        icon={<BarChart2 className="h-4 w-4" />}
      />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {loading && coins.length === 0
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-lg border border-[#1e2535] p-3">
                <Skeleton className="mb-2 h-3 w-12" />
                <Skeleton className="h-5 w-20" />
              </div>
            ))
          : coins.map((coin) => {
              const price = parseFloat(mids[coin] || '0')
              const change = getChange(coin)
              const isUp = change >= 0
              return (
                <div
                  key={coin}
                  className="rounded-lg border border-[#1e2535] bg-[#0d0f14] p-3 hover:border-[#2a3352] transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-[#e2e8f0]">{coin}</span>
                    <div className={cn('flex items-center gap-0.5', isUp ? 'text-green-400' : 'text-red-400')}>
                      {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      <span className="text-xs font-num">{formatPct(change)}</span>
                    </div>
                  </div>
                  <p className="font-num text-sm font-bold text-[#e2e8f0]">
                    {formatUSD(price)}
                  </p>
                </div>
              )
            })}
      </div>
    </Card>
  )
}
