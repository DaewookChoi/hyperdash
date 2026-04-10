'use client'

import { ExternalLink, Copy, Check, Zap } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '@/store/app'
import { useLocale } from '@/hooks/useLocale'

export function ReferralCTA() {
  const { referralCode } = useAppStore()
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  const referralUrl = `https://app.hyperliquid.xyz/join/${referralCode}`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-green-500/20 bg-gradient-to-r from-green-500/5 via-[#161b27] to-blue-500/5 p-5">
      {/* Background decoration */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-green-500/5 blur-2xl" />
      <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-blue-500/5 blur-2xl" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-green-500/20">
            <Zap className="h-5 w-5 text-green-400" />
          </div>
          <div>
            <h3 className="font-semibold text-[#e2e8f0]">{t('cta.startTrading')}</h3>
            <p className="mt-0.5 text-sm text-[#8b99b5]">{t('cta.startTradingDesc')}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-[#8b99b5]">{t('cta.referralCode')}:</span>
              <code className="rounded bg-[#1e2535] px-2 py-0.5 text-xs font-mono text-green-400">
                {referralCode}
              </code>
              <button
                onClick={handleCopy}
                className="text-[#8b99b5] hover:text-green-400 transition-colors"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-green-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
        <a
          href={referralUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 flex items-center gap-2 rounded-xl bg-green-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-green-400 transition-colors"
        >
          {t('cta.referralBonus')}
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
