'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Card, CardHeader } from '@/components/ui/Card'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD } from '@/lib/utils'
import type { PortfolioSummary } from '@/types'
import { PieChart as PieChartIcon } from 'lucide-react'

const COLORS = [
  '#4ade80', '#60a5fa', '#f59e0b', '#a78bfa', '#f87171',
  '#34d399', '#38bdf8', '#fb923c', '#c084fc', '#fb7185',
]

interface Props {
  portfolio: PortfolioSummary | null
  spotValue?: number
}

export function AssetPieChart({ portfolio, spotValue = 0 }: Props) {
  const { t } = useLocale()

  if (!portfolio) return null

  const data = []

  // Positions
  for (const pos of portfolio.positions) {
    data.push({
      name: pos.coin,
      value: pos.positionValue,
      type: 'position',
    })
  }

  // Available balance
  if (portfolio.availableBalance > 0) {
    data.push({
      name: 'USDC (가용)',
      value: portfolio.availableBalance,
      type: 'balance',
    })
  }

  // Spot balances
  if (spotValue > 0) {
    data.push({
      name: 'Spot',
      value: spotValue,
      type: 'spot',
    })
  }

  if (data.length === 0) return null

  const total = data.reduce((sum, d) => sum + d.value, 0)

  return (
    <Card>
      <CardHeader
        title={t('portfolio.assetAllocation')}
        icon={<PieChartIcon className="h-4 w-4" />}
      />
      <div className="flex items-center gap-4">
        <div className="h-48 w-48 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [formatUSD(Number(value)), '']}
                contentStyle={{
                  backgroundColor: '#161b27',
                  border: '1px solid #1e2535',
                  borderRadius: '8px',
                  color: '#e2e8f0',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-1.5 min-w-0">
          {data.map((item, i) => (
            <div key={item.name} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="h-2 w-2 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="text-xs text-[#8b99b5] truncate">{item.name}</span>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-xs font-num text-[#e2e8f0]">
                  {total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0'}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
