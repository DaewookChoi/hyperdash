'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatPct, formatNumber, cn } from '@/lib/utils'
import type { AllMids, MetaAndAssetCtxs } from '@/types'
import { BarChart2, TrendingUp, TrendingDown } from 'lucide-react'

interface Props {
  mids: AllMids
  meta: MetaAndAssetCtxs | null
  loading: boolean
  limit?: number
}

export function TopMarketsTable({ mids, meta, loading, limit = 20 }: Props) {
  const { t } = useLocale()

  if (!meta) return null

  const rows = meta.universe
    .map((asset, i) => {
      const ctx = meta.assetCtxs[i]
      if (!ctx) return null
      const price = parseFloat(ctx.markPx || '0')
      const prevPrice = parseFloat(ctx.prevDayPx || '0')
      const change = prevPrice > 0 ? ((price - prevPrice) / prevPrice) * 100 : 0
      const volume = parseFloat(ctx.dayNtlVlm || '0')
      const oi = parseFloat(ctx.openInterest || '0') * price
      const funding = parseFloat(ctx.funding || '0') * 100

      return {
        name: asset.name,
        price,
        change,
        volume,
        oi,
        funding,
      }
    })
    .filter((r): r is NonNullable<typeof r> => r !== null && r.price > 0)
    .sort((a, b) => b.volume - a.volume)
    .slice(0, limit)

  return (
    <Card>
      <CardHeader
        title="전체 시장"
        icon={<BarChart2 className="h-4 w-4" />}
        subtitle={`${rows.length}개 종목`}
      />
      {loading && rows.length === 0 ? (
        <SkeletonTable rows={8} />
      ) : (
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1e2535]">
                <th className="pb-2 text-left font-medium text-[#8b99b5]">종목</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('market.price')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('market.change24h')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5] hidden sm:table-cell">{t('market.volume24h')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5] hidden md:table-cell">{t('market.openInterest')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5] hidden lg:table-cell">{t('market.fundingRate')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name} className="border-b border-[#0d0f14] hover:bg-[#1e2535]/30 transition-colors">
                  <td className="py-2 font-semibold text-[#e2e8f0]">{row.name}</td>
                  <td className="py-2 text-right font-num text-[#e2e8f0]">
                    {formatUSD(row.price)}
                  </td>
                  <td className={cn('py-2 text-right font-num', row.change >= 0 ? 'text-green-400' : 'text-red-400')}>
                    <div className="flex items-center justify-end gap-1">
                      {row.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {formatPct(row.change)}
                    </div>
                  </td>
                  <td className="py-2 text-right font-num text-[#8b99b5] hidden sm:table-cell">
                    {formatUSD(row.volume)}
                  </td>
                  <td className="py-2 text-right font-num text-[#8b99b5] hidden md:table-cell">
                    {formatUSD(row.oi)}
                  </td>
                  <td className={cn('py-2 text-right font-num hidden lg:table-cell', row.funding >= 0 ? 'text-green-400' : 'text-red-400')}>
                    {(row.funding >= 0 ? '+' : '') + row.funding.toFixed(4)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
