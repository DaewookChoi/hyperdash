'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatNumber, formatDate } from '@/lib/utils'
import type { OpenOrder } from '@/types'
import { ClipboardList } from 'lucide-react'

interface Props {
  orders: OpenOrder[]
  loading: boolean
}

export function OpenOrdersTable({ orders, loading }: Props) {
  const { t } = useLocale()

  return (
    <Card>
      <CardHeader
        title={t('positions.openOrders')}
        icon={<ClipboardList className="h-4 w-4" />}
        subtitle={orders.length > 0 ? `${orders.length}개` : undefined}
      />
      {loading && orders.length === 0 ? (
        <SkeletonTable rows={3} />
      ) : orders.length === 0 ? (
        <p className="py-6 text-center text-sm text-[#8b99b5]">{t('positions.noOrders')}</p>
      ) : (
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1e2535]">
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('positions.coin')}</th>
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('positions.side')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.size')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.price')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.filled')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('positions.time')}</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const filled = parseFloat(order.origSz) - parseFloat(order.sz)
                const fillPct = (filled / parseFloat(order.origSz)) * 100
                return (
                  <tr key={order.oid} className="border-b border-[#0d0f14] hover:bg-[#1e2535]/30 transition-colors">
                    <td className="py-2.5 font-semibold text-[#e2e8f0]">{order.coin}</td>
                    <td className="py-2.5">
                      <Badge variant={order.side === 'B' ? 'green' : 'red'}>
                        {order.side === 'B' ? t('positions.buy') : t('positions.sell')}
                      </Badge>
                    </td>
                    <td className="py-2.5 text-right font-num text-[#e2e8f0]">
                      {formatNumber(parseFloat(order.sz), 4)}
                    </td>
                    <td className="py-2.5 text-right font-num text-[#e2e8f0]">
                      {formatUSD(parseFloat(order.limitPx))}
                    </td>
                    <td className="py-2.5 text-right font-num">
                      <div className="text-[#e2e8f0]">{fillPct.toFixed(0)}%</div>
                      <div className="text-[#8b99b5]">{formatNumber(filled, 4)}/{formatNumber(parseFloat(order.origSz), 4)}</div>
                    </td>
                    <td className="py-2.5 text-right text-[#8b99b5]">
                      {formatDate(order.timestamp)}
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
