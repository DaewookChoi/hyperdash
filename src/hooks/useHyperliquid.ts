'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  getClearinghouseState,
  getOpenOrders,
  getUserFills,
  getAllMids,
  getMetaAndAssetCtxs,
  getSpotClearinghouseState,
  computePortfolio,
} from '@/lib/hyperliquid'
import type {
  ClearinghouseState,
  OpenOrder,
  UserFill,
  MetaAndAssetCtxs,
  AllMids,
  SpotClearinghouseState,
  PortfolioSummary,
} from '@/types'

interface UsePortfolioResult {
  portfolio: PortfolioSummary | null
  clearinghouseState: ClearinghouseState | null
  openOrders: OpenOrder[]
  recentFills: UserFill[]
  spotBalances: SpotClearinghouseState | null
  mids: AllMids
  meta: MetaAndAssetCtxs | null
  loading: boolean
  error: string | null
  refetch: () => void
  lastUpdated: Date | null
}

export function usePortfolio(address: string): UsePortfolioResult {
  const [portfolio, setPortfolio] = useState<PortfolioSummary | null>(null)
  const [clearinghouseState, setClearinghouseState] = useState<ClearinghouseState | null>(null)
  const [openOrders, setOpenOrders] = useState<OpenOrder[]>([])
  const [recentFills, setRecentFills] = useState<UserFill[]>([])
  const [spotBalances, setSpotBalances] = useState<SpotClearinghouseState | null>(null)
  const [mids, setMids] = useState<AllMids>({})
  const [meta, setMeta] = useState<MetaAndAssetCtxs | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchAll = useCallback(async () => {
    if (!address || !/^0x[a-fA-F0-9]{40}$/.test(address)) return

    setLoading(true)
    setError(null)

    try {
      const [state, orders, fills, allMids, spotState, metaCtxs] = await Promise.all([
        getClearinghouseState(address),
        getOpenOrders(address),
        getUserFills(address),
        getAllMids(),
        getSpotClearinghouseState(address).catch(() => null),
        getMetaAndAssetCtxs().catch(() => null),
      ])

      setClearinghouseState(state)
      setOpenOrders(orders)
      setRecentFills(fills)
      setMids(allMids)
      if (spotState) setSpotBalances(spotState)
      if (metaCtxs) setMeta(metaCtxs)

      const computed = computePortfolio(state, allMids)
      setPortfolio(computed)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err instanceof Error ? err.message : '데이터를 불러오지 못했습니다')
    } finally {
      setLoading(false)
    }
  }, [address])

  useEffect(() => {
    if (!address) {
      setPortfolio(null)
      setClearinghouseState(null)
      setOpenOrders([])
      setRecentFills([])
      setSpotBalances(null)
      return
    }

    fetchAll()

    // Auto-refresh every 15 seconds
    intervalRef.current = setInterval(fetchAll, 15000)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [address, fetchAll])

  return {
    portfolio,
    clearinghouseState,
    openOrders,
    recentFills,
    spotBalances,
    mids,
    meta,
    loading,
    error,
    refetch: fetchAll,
    lastUpdated,
  }
}

export function useMarketData() {
  const [mids, setMids] = useState<AllMids>({})
  const [meta, setMeta] = useState<MetaAndAssetCtxs | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchMarket = useCallback(async () => {
    try {
      const [allMids, metaCtxs] = await Promise.all([
        getAllMids(),
        getMetaAndAssetCtxs(),
      ])
      setMids(allMids)
      setMeta(metaCtxs)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching market data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchMarket()
    const interval = setInterval(fetchMarket, 10000)
    return () => clearInterval(interval)
  }, [fetchMarket])

  return { mids, meta, loading, error }
}
