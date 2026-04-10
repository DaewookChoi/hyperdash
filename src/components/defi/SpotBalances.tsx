'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { SkeletonTable } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatNumber } from '@/lib/utils'
import type { SpotClearinghouseState, AllMids } from '@/types'
import { Coins } from 'lucide-react'

interface Props {
  spotBalances: SpotClearinghouseState | null
  mids: AllMids
  loading: boolean
}

export function SpotBalances({ spotBalances, mids, loading }: Props) {
  const { t } = useLocale()

  const balances = spotBalances?.balances?.filter(
    (b) => parseFloat(b.total) > 0
  ) || []

  const getPrice = (coin: string): number => {
    if (coin === 'USDC' || coin === 'USDT') return 1
    return mids[coin] ? parseFloat(mids[coin]) : 0
  }

  return (
    <Card>
      <CardHeader
        title={t('defi.spotBalances')}
        icon={<Coins className="h-4 w-4" />}
        subtitle={balances.length > 0 ? `${balances.length}개 토큰` : undefined}
      />
      {loading && balances.length === 0 ? (
        <SkeletonTable rows={3} />
      ) : balances.length === 0 ? (
        <p className="py-6 text-center text-sm text-[#8b99b5]">{t('defi.noBalances')}</p>
      ) : (
        <div className="overflow-x-auto -mx-4 px-4">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#1e2535]">
                <th className="pb-2 text-left font-medium text-[#8b99b5]">{t('defi.token')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('defi.balance')}</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">홀드</th>
                <th className="pb-2 text-right font-medium text-[#8b99b5]">{t('defi.value')}</th>
              </tr>
            </thead>
            <tbody>
              {balances.map((b) => {
                const total = parseFloat(b.total)
                const hold = parseFloat(b.hold)
                const price = getPrice(b.coin)
                const value = total * price
                return (
                  <tr key={b.coin} className="border-b border-[#0d0f14] hover:bg-[#1e2535]/30 transition-colors">
                    <td className="py-2.5 font-semibold text-[#e2e8f0]">{b.coin}</td>
                    <td className="py-2.5 text-right font-num text-[#e2e8f0]">
                      {formatNumber(total, 4)}
                    </td>
                    <td className="py-2.5 text-right font-num text-[#8b99b5]">
                      {hold > 0 ? formatNumber(hold, 4) : '-'}
                    </td>
                    <td className="py-2.5 text-right font-num text-[#e2e8f0]">
                      {value > 0 ? formatUSD(value) : '-'}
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
