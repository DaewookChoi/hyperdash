'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Locale } from '@/lib/i18n'

interface AppState {
  // Wallet / address
  address: string
  connectedAddress: string | null
  setAddress: (address: string) => void
  setConnectedAddress: (address: string | null) => void

  // UI
  locale: Locale
  setLocale: (locale: Locale) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void

  // Referral
  referralCode: string
  setReferralCode: (code: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      address: '',
      connectedAddress: null,
      setAddress: (address) => set({ address }),
      setConnectedAddress: (connectedAddress) => set({ connectedAddress }),

      locale: 'ko',
      setLocale: (locale) => set({ locale }),
      sidebarOpen: true,
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

      referralCode: 'HYPERDASH',
      setReferralCode: (referralCode) => set({ referralCode }),
    }),
    {
      name: 'hyperdash-store',
      partialize: (state) => ({
        address: state.address,
        locale: state.locale,
        referralCode: state.referralCode,
      }),
    }
  )
)

// Derived: active address = connected wallet or manually entered
export function useActiveAddress() {
  const { address, connectedAddress } = useAppStore()
  return connectedAddress || address
}
