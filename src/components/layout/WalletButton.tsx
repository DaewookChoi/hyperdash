'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { useEffect } from 'react'
import { Wallet, LogOut, ChevronDown } from 'lucide-react'
import { useAppStore } from '@/store/app'
import { shortenAddress } from '@/lib/utils'

export function WalletButton() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()
  const { setConnectedAddress, setAddress } = useAppStore()

  // Sync wagmi address → app store
  useEffect(() => {
    if (isConnected && address) {
      setConnectedAddress(address)
      setAddress(address)
    } else {
      setConnectedAddress(null)
    }
  }, [isConnected, address, setConnectedAddress, setAddress])

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-1">
        <div className="hidden sm:flex items-center gap-1.5 rounded-lg border border-green-500/30 bg-green-500/10 px-3 py-1.5 text-xs text-green-400">
          <span className="h-1.5 w-1.5 rounded-full bg-green-400 pulse-dot" />
          <span className="font-mono">{shortenAddress(address)}</span>
        </div>
        <button
          onClick={() => disconnect()}
          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#1e2535] bg-[#161b27] text-[#8b99b5] hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 transition-colors"
          title="연결 해제"
        >
          <LogOut className="h-3.5 w-3.5" />
        </button>
      </div>
    )
  }

  // Find MetaMask/injected connector first
  const injectedConnector = connectors.find((c) => c.type === 'injected')
  const walletConnectConnector = connectors.find((c) => c.type === 'walletConnect')

  return (
    <div className="flex items-center gap-1">
      {injectedConnector && (
        <button
          onClick={() => connect({ connector: injectedConnector })}
          disabled={isPending}
          className="flex items-center gap-1.5 rounded-lg border border-[#1e2535] bg-[#161b27] px-3 py-1.5 text-xs text-[#8b99b5] hover:border-green-500/30 hover:bg-green-500/10 hover:text-green-400 transition-colors disabled:opacity-50"
        >
          <Wallet className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {isPending ? '연결 중...' : '지갑 연결'}
          </span>
        </button>
      )}
    </div>
  )
}
