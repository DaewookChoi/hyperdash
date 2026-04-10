'use client'

import { Card, CardHeader } from '@/components/ui/Card'
import { useLocale } from '@/hooks/useLocale'
import { formatUSD } from '@/lib/utils'
import { Layers, TrendingUp } from 'lucide-react'

// Staking info for HYPE/kHYPE/KNTQ
// These are static/estimated values - in production you'd fetch from HyperEVM contracts
const STAKING_PROTOCOLS = [
  {
    name: 'HYPE Staking',
    token: 'HYPE',
    description: '네이티브 HYPE 스테이킹',
    apy: '~8-12%',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    link: 'https://app.hyperliquid.xyz/staking',
  },
  {
    name: 'kHYPE',
    token: 'kHYPE',
    description: '리퀴드 스테이킹 토큰',
    apy: '~10-15%',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    link: 'https://app.hyperliquid.xyz',
  },
  {
    name: 'KNTQ Staking',
    token: 'KNTQ',
    description: 'KNTQ 유동성 풀',
    apy: '~5-8%',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    link: 'https://app.hyperliquid.xyz',
  },
]

interface Props {
  hypeBalance?: number
  hypePrice?: number
}

export function StakingCard({ hypeBalance = 0, hypePrice = 0 }: Props) {
  const { t } = useLocale()

  return (
    <Card>
      <CardHeader
        title={t('defi.staking')}
        icon={<Layers className="h-4 w-4" />}
        subtitle="Hyperliquid 생태계 스테이킹"
      />
      <div className="space-y-3">
        {STAKING_PROTOCOLS.map((protocol) => (
          <a
            key={protocol.name}
            href={protocol.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-[#1e2535] p-3 hover:border-[#2a3352] hover:bg-[#1e2535]/30 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${protocol.bg}`}>
                <Layers className={`h-4 w-4 ${protocol.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-[#e2e8f0]">{protocol.name}</p>
                <p className="text-xs text-[#8b99b5]">{protocol.description}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp className="h-3 w-3" />
                <span className="text-xs font-semibold">{protocol.apy}</span>
              </div>
              <p className="text-xs text-[#8b99b5]">APY</p>
            </div>
          </a>
        ))}

        {hypeBalance > 0 && hypePrice > 0 && (
          <div className="rounded-lg border border-green-500/20 bg-green-500/5 p-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-[#8b99b5]">보유 HYPE 가치</span>
              <span className="text-sm font-bold text-green-400">
                {formatUSD(hypeBalance * hypePrice)}
              </span>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
