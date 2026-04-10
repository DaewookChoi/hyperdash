// Hyperliquid API Types

export interface AssetPosition {
  position: {
    coin: string
    szi: string // size (positive = long, negative = short)
    leverage: {
      type: 'isolated' | 'cross'
      value: number
      rawUsd?: string
    }
    entryPx: string | null
    positionValue: string
    unrealizedPnl: string
    returnOnEquity: string
    liquidationPx: string | null
    marginUsed: string
    maxTradeSzs: [string, string]
    cumFunding: {
      allTime: string
      sinceChange: string
      sinceOpen: string
    }
  }
  type: 'oneWay'
}

export interface ClearinghouseState {
  assetPositions: AssetPosition[]
  crossMaintenanceMarginUsed: string
  crossMarginSummary: {
    accountValue: string
    totalMarginUsed: string
    totalNtlPos: string
    totalRawUsd: string
  }
  marginSummary: {
    accountValue: string
    totalMarginUsed: string
    totalNtlPos: string
    totalRawUsd: string
  }
  time: number
  withdrawable: string
}

export interface OpenOrder {
  coin: string
  limitPx: string
  oid: number
  origSz: string
  reduceOnly: boolean
  side: 'A' | 'B' // A = ask (sell), B = bid (buy)
  sz: string
  timestamp: number
  cloid?: string
  orderType: string
  tif: 'Gtc' | 'Alo' | 'Ioc'
  triggerCondition?: string
  triggerPx?: string
}

export interface UserFill {
  closedPnl: string
  coin: string
  crossed: boolean
  dir: string
  hash: string
  oid: number
  px: string
  side: 'A' | 'B'
  sz: string
  time: number
  startPosition: string
  fee: string
  feeToken: string
  builderFee?: string
}

export interface AssetMeta {
  name: string
  szDecimals: number
  maxLeverage: number
  onlyIsolated?: boolean
}

export interface AssetContext {
  dayNtlVlm: string
  funding: string
  impactPxs: [string, string]
  markPx: string
  midPx: string | null
  openInterest: string
  oraclePx: string
  premium: string | null
  prevDayPx: string
}

export interface MetaAndAssetCtxs {
  universe: AssetMeta[]
  assetCtxs: AssetContext[]
}

export interface AllMids {
  [coin: string]: string
}

export interface SpotBalance {
  coin: string
  hold: string
  total: string
  entryNtl: string
}

export interface SpotClearinghouseState {
  balances: SpotBalance[]
}

// Portfolio computed types
export interface PositionDisplay {
  coin: string
  side: 'long' | 'short'
  size: number
  entryPrice: number
  markPrice: number
  liquidationPrice: number | null
  unrealizedPnl: number
  unrealizedPnlPct: number
  positionValue: number
  leverage: number
  leverageType: 'isolated' | 'cross'
  marginUsed: number
  funding: number
}

export interface PortfolioSummary {
  totalValue: number
  totalPnl: number
  totalPnlPct: number
  availableBalance: number
  marginUsed: number
  positions: PositionDisplay[]
}
