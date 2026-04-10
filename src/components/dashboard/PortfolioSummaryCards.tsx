'use client'

import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD, formatKRW, formatPct } from '@/lib/utils'
import { TrendingUp, TrendingDown, DollarSign, Shield, Wallet } from 'lucide-react'
import type { PortfolioSummary } from '@/types'
import { cn } from '@/lib/utils'

interface Props {
  portfolio: PortfolioSummary | null
  loading: boolean
}

export function PortfolioSummaryCards({ portfolio, loading }: Props) {
  const { t } = useLocale()

  if (loading && !portfolio) {
    return (
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <Skeleton className="mb-2 h-3 w-20" />
            <Skeleton className="h-7 w-32" />
            <Skeleton className="mt-1 h-3 w-24" />
          </Card>
        ))}
      </div>
    )
  }

  const stats = [
    {
      label: t('portfolio.totalValue'),
      value: portfolio ? formatUSD(portfolio.totalValue) : '$0.00',
      sub: portfolio ? formatKRW(portfolio.totalValue) : '₩0',
      icon: DollarSign,
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/10',
    },
    {
      label: t('portfolio.unrealizedPnl'),
      value: portfolio ? formatUSD(Math.abs(portfolio.totalPnl)) : '$0.00',
      prefix: portfolio && portfolio.totalPnl !== 0 ? (portfolio.totalPnl > 0 ? '+' : '-') : '',
      sub: portfolio ? formatPct(portfolio.totalPnlPct) : '0.00%',
      icon: portfolio && portfolio.totalPnl < 0 ? TrendingDown : TrendingUp,
      iconColor: portfolio && portfolio.totalPnl < 0 ? 'text-red-400' : 'text-green-400',
      iconBg: portfolio && portfolio.totalPnl < 0 ? 'bg-red-500/10' : 'bg-green-500/10',
      valueColor: portfolio
        ? portfolio.totalPnl >= 0
          ? 'text-green-400'
          : 'text-red-400'
        : 'text-[#e2e8f0]',
    },
    {
      label: t('portfolio.availableBalance'),
      value: portfolio ? formatUSD(portfolio.availableBalance) : '$0.00',
      sub: portfolio ? formatKRW(portfolio.availableBalance) : '₩0',
      icon: Wallet,
      iconColor: 'text-yellow-400',
      iconBg: 'bg-yellow-500/10',
    },
    {
      label: t('portfolio.marginUsed'),
      value: portfolio ? formatUSD(portfolio.marginUsed) : '$0.00',
      sub: portfolio
        ? `${portfolio.positions.length}개 포지션`
        : '0개 포지션',
      icon: Shield,
      iconColor: 'text-purple-400',
      iconBg: 'bg-purple-500/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat, i) => {
        const Icon = stat.icon
        return (
          <Card key={i} hover>
            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-[#8b99b5]">{stat.label}</p>
                <p className={cn('mt-1 text-xl font-bold font-num truncate', stat.valueColor || 'text-[#e2e8f0]')}>
                  {stat.prefix || ''}
                  {stat.value}
                </p>
                <p className={cn(
                  'mt-0.5 text-xs font-num',
                  stat.valueColor && i === 1 ? stat.valueColor : 'text-[#8b99b5]'
                )}>
                  {stat.sub}
                </p>
              </div>
              <div className={cn('flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg ml-2', stat.iconBg)}>
                <Icon className={cn('h-4 w-4', stat.iconColor)} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
