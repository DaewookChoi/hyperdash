'use client'

import { useState } from 'react'
import { Search, Wallet, Globe, RefreshCw, Copy, Check } from 'lucide-react'
import { useAppStore, useActiveAddress } from '@/store/app'
import { useLocale } from '@/hooks/useLocale'
import { isValidAddress, shortenAddress } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { WalletButton } from '@/components/layout/WalletButton'

export function Header() {
  const { address, setAddress } = useAppStore()
  const activeAddress = useActiveAddress()
  const { locale, toggleLocale, t } = useLocale()
  const [inputValue, setInputValue] = useState(address)
  const [inputError, setInputError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const val = inputValue.trim()
    if (!val) {
      setAddress('')
      return
    }
    if (!isValidAddress(val)) {
      setInputError(t('header.invalidAddress'))
      return
    }
    setInputError('')
    setAddress(val)
  }

  const handleCopy = async () => {
    if (!activeAddress) return
    await navigator.clipboard.writeText(activeAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-[#1e2535] bg-[#0d0f14]/95 backdrop-blur px-4">
      {/* Address search */}
      <form onSubmit={handleSearch} className="flex flex-1 items-center gap-2 max-w-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8b99b5]" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setInputError('')
            }}
            placeholder={t('header.searchPlaceholder')}
            className="w-full rounded-lg border border-[#1e2535] bg-[#161b27] py-2 pl-9 pr-4 text-sm text-[#e2e8f0] placeholder-[#8b99b5] outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-colors"
          />
          {inputError && (
            <p className="absolute -bottom-5 left-0 text-xs text-red-400">{inputError}</p>
          )}
        </div>
        <Button type="submit" variant="primary" size="sm">
          <Search className="h-3.5 w-3.5" />
          조회
        </Button>
      </form>

      {/* Active address display */}
      {activeAddress && (
        <button
          onClick={handleCopy}
          className="hidden sm:flex items-center gap-1.5 rounded-lg border border-[#1e2535] bg-[#161b27] px-3 py-1.5 text-xs text-[#8b99b5] hover:border-[#2a3352] hover:text-[#e2e8f0] transition-colors"
        >
          <Wallet className="h-3.5 w-3.5" />
          <span className="font-mono">{shortenAddress(activeAddress)}</span>
          {copied ? <Check className="h-3 w-3 text-green-400" /> : <Copy className="h-3 w-3" />}
        </button>
      )}

      {/* Wallet Connect */}
      <WalletButton />

      {/* Language toggle */}
      <button
        onClick={toggleLocale}
        className="flex items-center gap-1.5 rounded-lg border border-[#1e2535] bg-[#161b27] px-3 py-1.5 text-xs text-[#8b99b5] hover:border-[#2a3352] hover:text-[#e2e8f0] transition-colors"
      >
        <Globe className="h-3.5 w-3.5" />
        <span>{locale === 'ko' ? 'EN' : '한국어'}</span>
      </button>
    </header>
  )
}
