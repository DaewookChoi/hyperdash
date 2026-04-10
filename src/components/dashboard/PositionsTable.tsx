'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatNumber, formatPct, cn } from '@/lib/utils'
import type { PositionDisplay } from '@/types'
import { TrendingUp } from 'lucide-react'
import Link from 'next/link'

interface Props {
  positions: PositionDisplay[]
  loading: boolean
  compact?: boolean
}

export function PositionsTable({ positions, loading, compact }: Props) {
  const { t } = useLocale()

  return (
    <Card>
      <CardHeader
        title={t('positions.title')}
        icon={<TrendingUp className="h-4 w-4" />}
        action={
          compact && positions.length > 0 ? (
            <Link
              href="/positions"
              className="text-xs text-[#8b99b5] hover:text-green-400 transition-colors"
            >
              전체 보기 →
            </Link>
          ) : null
        }
      />

      {loading && positions.length === 0 ? (
        <SkeletonTable rows={3} />
      ) : positions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-8 text-[#8b99b5]">
          <TrendingUp className="h-8 w-8 mb-2 opacity-30" />
          <p className="text-sm">{t('positions.noPositions')}</p>
        </div>
      ) : (
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1e2535]">
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('positions.coin')}</th>
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('positions.side')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.size')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.entryPrice')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.markPrice')}</th>
                {!compact && (
                  <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.liqPrice')}</th>
                )}
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.pnl')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.leverage')}</th>
              </tr>
            </thead>
            <tbody>
              {(compact ? positions.slice(0, 5) : positions).map((pos) => (
                <tr key={pos.coin} className="border-b border-[#0d0f14] hover:bg-[#1e2535]/30 transition-colors">
                  <td className="py-2.5 font-semibold text-[#e2e8f0]">{pos.coin}</td>
                  <td className="py-2.5">
                    <Badge variant={pos.side === 'long' ? 'green' : 'red'}>
                      {pos.side === 'long' ? t('positions.long') : t('positions.short')}
                    </Badge>
                  </td>
                  <td className="py-2.5 text-right font-num text-[#e2e8f0]">
                    {formatNumber(pos.size, 4)}
                  </td>
                  <td className="py-2.5 text-right font-num text-[#8b99b5]">
                    {formatUSD(pos.entryPrice)}
                  </td>
                  <td className="py-2.5 text-right font-num text-[#e2e8f0]">
                    {formatUSD(pos.markPrice)}
                  </td>
                  {!compact && (
                    <td className="py-2.5 text-right font-num text-[#8b99b5]">
                      {pos.liquidationPrice ? formatUSD(pos.liquidationPrice) : '-'}
                    </td>
                  )}
                  <td className={cn('py-2.5 text-right font-num', pos.unrealizedPnl >= 0 ? 'text-green-400' : 'text-red-400')}>
                    <div>{(pos.unrealizedPnl >= 0 ? '+' : '') + formatUSD(pos.unrealizedPnl)}</div>
                    <div className="text-xs opacity-70">{formatPct(pos.unrealizedPnlPct)}</div>
                  </td>
                  <td className="py-2.5 text-right">
                    <span className="rounded bg-[#1e2535] px-1.5 py-0.5 text-xs font-num text-[#8b99b5]">
                      {pos.leverage}x
                    </span>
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
