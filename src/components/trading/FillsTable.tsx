'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatNumber, formatDate, cn } from '@/lib/utils'
import type { UserFill } from '@/types'
import { History } from 'lucide-react'

interface Props {
  fills: UserFill[]
  loading: boolean
  limit?: number
}

export function FillsTable({ fills, loading, limit }: Props) {
  const { t } = useLocale()
  const displayFills = limit ? fills.slice(0, limit) : fills

  return (
    <Card>
      <CardHeader
        title={t('positions.recentFills')}
        icon={<History className="h-4 w-4" />}
        subtitle={fills.length > 0 ? `최근 ${fills.length}건` : undefined}
      />
      {loading && fills.length === 0 ? (
        <SkeletonTable rows={5} />
      ) : fills.length === 0 ? (
        <p className="py-6 text-center text-sm text-[#8b99b5]">{t('positions.noFills')}</p>
      ) : (
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1e2535]">
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('positions.coin')}</th>
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('positions.side')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.size')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.price')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">실현 PnL</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.fee')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.time')}</th>
              </tr>
            </thead>
            <tbody>
              {displayFills.map((fill, i) => {
                const pnl = parseFloat(fill.closedPnl)
                const fee = parseFloat(fill.fee)
                return (
                  <tr key={`${fill.oid}-${i}`} className="border-b border-[#0d0f14] hover:bg-[#1e2535]/30 transition-colors">
                    <td className="py-2 font-semibold text-[#e2e8f0]">{fill.coin}</td>
                    <td className="py-2">
                      <Badge variant={fill.side === 'B' ? 'green' : 'red'}>
                        {fill.side === 'B' ? t('positions.buy') : t('positions.sell')}
                      </Badge>
                    </td>
                    <td className="py-2 text-right font-num text-[#e2e8f0]">
                      {formatNumber(parseFloat(fill.sz), 4)}
                    </td>
                    <td className="py-2 text-right font-num text-[#e2e8f0]">
                      {formatUSD(parseFloat(fill.px))}
                    </td>
                    <td className={cn('py-2 text-right font-num', pnl === 0 ? 'text-[#8b99b5]' : pnl > 0 ? 'text-green-400' : 'text-red-400')}>
                      {pnl === 0 ? '-' : (pnl > 0 ? '+' : '') + formatUSD(pnl)}
                    </td>
                    <td className="py-2 text-right font-num text-[#8b99b5]">
                      -{formatUSD(fee)}
                    </td>
                    <td className="py-2 text-right text-[#8b99b5]">
                      {formatDate(fill.time)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  )
}
