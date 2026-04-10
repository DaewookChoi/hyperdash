'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { useLocale } from '@/hooks/useLocale'
import { useEffect, useState } from 'react'
import { Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FearGreedData {
  value: number
  classification: string
  timestamp: string
}

function getColor(value: number): string {
  if (value <= 20) return '#f87171' // extreme fear
  if (value <= 40) return '#fb923c' // fear
  if (value <= 60) return '#fbbf24' // neutral
  if (value <= 80) return '#a3e635' // greed
  return '#4ade80' // extreme greed
}

function getLabel(value: number): string {
  if (value <= 20) return '극단적 공포'
  if (value <= 40) return '공포'
  if (value <= 60) return '중립'
  if (value <= 80) return '탐욕'
  return '극단적 탐욕'
}

export function FearGreedGauge() {
  const { t } = useLocale()
  const [data, setData] = useState<FearGreedData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Alternative.me Fear & Greed API
    fetch('https://api.alternative.me/fng/?limit=1')
      .then((r) => r.json())
      .then((json) => {
        const item = json?.data?.[0]
        if (item) {
          setData({
            value: parseInt(item.value),
            classification: item.value_classification,
            timestamp: item.timestamp,
          })
        }
      })
      .catch(() => {
        // Fallback mock data
        setData({ value: 52, classification: 'Neutral', timestamp: '' })
      })
      .finally(() => setLoading(false))
  }, [])

  const value = data?.value ?? 50
  const color = getColor(value)
  const label = getLabel(value)

  // Gauge arc calculation
  const radius = 70
  const circumference = Math.PI * radius // half circle
  const progress = (value / 100) * circumference

  return (
    <Card>
      <CardHeader
        title={t('market.fearGreed')}
        icon={<Activity className="h-4 w-4" />}
        subtitle={t('market.fearGreedDesc')}
      />
      <div className="flex flex-col items-center py-2">
        {loading ? (
          <div className="h-32 w-48 shimmer rounded-full" />
        ) : (
          <>
            {/* SVG Gauge */}
            <svg width="180" height="100" viewBox="0 0 180 100">
              {/* Background arc */}
              <path
                d="M 10 90 A 80 80 0 0 1 170 90"
                fill="none"
                stroke="#1e2535"
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Progress arc */}
              <path
                d="M 10 90 A 80 80 0 0 1 170 90"
                fill="none"
                stroke={color}
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={`${(value / 100) * 251.3} 251.3`}
                style={{ filter: `drop-shadow(0 0 6px ${color}60)` }}
              />
              {/* Needle */}
              <g transform={`rotate(${value * 1.8 - 90}, 90, 90)`}>
                <line x1="90" y1="90" x2="90" y2="25" stroke={color} strokeWidth="3" strokeLinecap="round" />
                <circle cx="90" cy="90" r="5" fill={color} />
              </g>
              {/* Value */}
              <text x="90" y="78" textAnchor="middle" fill={color} fontSize="28" fontWeight="bold" fontFamily="monospace">
                {value}
              </text>
            </svg>

            <p className="mt-1 text-sm font-semibold" style={{ color }}>
              {label}
            </p>

            {/* Scale labels */}
            <div className="mt-3 flex w-full justify-between px-2 text-xs text-[#8b99b5]">
              <span>😱 공포</span>
              <span>😐 중립</span>
              <span>😈 탐욕</span>
            </div>
          </>
        )}
      </div>
    </Card>
  )
}
