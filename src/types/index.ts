export * from './hyperliquid'

export interface Language {
  code: 'ko' | 'en'
  name: string
}

export interface TokenPrice {
  symbol: string
  price: number
  change24h: number
  volume24h?: number
}

export interface FearGreedData {
  value: number
  classification: string
  timestamp: string
}
