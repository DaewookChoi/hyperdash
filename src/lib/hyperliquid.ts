import type {
  ClearinghouseState,
  OpenOrder,
  UserFill,
  MetaAndAssetCtxs,
  AllMids,
  SpotClearinghouseState,
  PositionDisplay,
  PortfolioSummary,
} from '@/types'

const HL_API_URL = 'https://api.hyperliquid.xyz/info'
const HL_WS_URL = 'wss://api.hyperliquid.xyz/ws'

async function hlPost<T>(body: Record<string, unknown>): Promise<T> {
  const res = await fetch(HL_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    next: { revalidate: 0 },
  })
  if (!res.ok) {
    throw new Error(`Hyperliquid API error: ${res.status} ${res.statusText}`)
  }
  return res.json() as Promise<T>
}

export async function getClearinghouseState(address: string): Promise<ClearinghouseState> {
  return hlPost<ClearinghouseState>({
    type: 'clearinghouseState',
    user: address,
  })
}

export async function getOpenOrders(address: string): Promise<OpenOrder[]> {
  return hlPost<OpenOrder[]>({
    type: 'openOrders',
    user: address,
  })
}

export async function getUserFills(address: string, limit = 50): Promise<UserFill[]> {
  const fills = await hlPost<UserFill[]>({
    type: 'userFills',
    user: address,
  })
  return fills.slice(0, limit)
}

export async function getMetaAndAssetCtxs(): Promise<MetaAndAssetCtxs> {
  const result = await hlPost<[{ universe: MetaAndAssetCtxs['universe'] }, MetaAndAssetCtxs['assetCtxs']]>({
    type: 'metaAndAssetCtxs',
  })
  return {
    universe: result[0].universe,
    assetCtxs: result[1],
  }
}

export async function getAllMids(): Promise<AllMids> {
  return hlPost<AllMids>({ type: 'allMids' })
}

export async function getSpotClearinghouseState(address: string): Promise<SpotClearinghouseState> {
  return hlPost<SpotClearinghouseState>({
    type: 'spotClearinghouseState',
    user: address,
  })
}

// Compute portfolio summary from raw API data
export function computePortfolio(
  state: ClearinghouseState,
  mids: AllMids
): PortfolioSummary {
  const positions: PositionDisplay[] = []

  for (const ap of state.assetPositions) {
    const { position } = ap
    if (position.szi === '0' || !position.szi) continue

    const size = parseFloat(position.szi)
    const entryPrice = position.entryPx ? parseFloat(position.entryPx) : 0
    const markPrice = mids[position.coin] ? parseFloat(mids[position.coin]) : entryPrice
    const positionValue = Math.abs(parseFloat(position.positionValue))
    const unrealizedPnl = parseFloat(position.unrealizedPnl)
    const unrealizedPnlPct =
      positionValue > 0 ? (unrealizedPnl / positionValue) * 100 : 0

    positions.push({
      coin: position.coin,
      side: size > 0 ? 'long' : 'short',
      size: Math.abs(size),
      entryPrice,
      markPrice,
      liquidationPrice: position.liquidationPx ? parseFloat(position.liquidationPx) : null,
      unrealizedPnl,
      unrealizedPnlPct,
      positionValue,
      leverage: position.leverage.value,
      leverageType: position.leverage.type,
      marginUsed: parseFloat(position.marginUsed),
      funding: parseFloat(position.cumFunding.sinceOpen),
    })
  }

  const totalValue = parseFloat(state.marginSummary.accountValue)
  const totalPnl = positions.reduce((sum, p) => sum + p.unrealizedPnl, 0)
  const totalPnlPct = totalValue > 0 ? (totalPnl / totalValue) * 100 : 0

  return {
    totalValue,
    totalPnl,
    totalPnlPct,
    availableBalance: parseFloat(state.withdrawable),
    marginUsed: parseFloat(state.marginSummary.totalMarginUsed),
    positions,
  }
}

// WebSocket client
export class HyperliquidWS {
  private ws: WebSocket | null = null
  private subscriptions: Map<string, (data: unknown) => void> = new Map()
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null
  private isConnected = false

  connect() {
    if (typeof window === 'undefined') return

    this.ws = new WebSocket(HL_WS_URL)

    this.ws.onopen = () => {
      this.isConnected = true
      // Re-subscribe after reconnect
      this.subscriptions.forEach((_, key) => {
        const [type, coin] = key.split(':')
        if (type === 'allMids') this.subscribeAllMids()
        if (type === 'trades' && coin) this.subscribeTrades(coin)
      })
    }

    this.ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data)
        if (msg.channel === 'allMids') {
          const handler = this.subscriptions.get('allMids')
          if (handler) handler(msg.data)
        } else if (msg.channel === 'trades') {
          const handler = this.subscriptions.get(`trades:${msg.data?.coin}`)
          if (handler) handler(msg.data)
        }
      } catch (e) {
        // ignore parse errors
      }
    }

    this.ws.onclose = () => {
      this.isConnected = false
      this.reconnectTimer = setTimeout(() => this.connect(), 3000)
    }

    this.ws.onerror = () => {
      this.ws?.close()
    }
  }

  subscribeAllMids(handler?: (data: unknown) => void) {
    if (handler) this.subscriptions.set('allMids', handler)
    if (this.isConnected && this.ws) {
      this.ws.send(JSON.stringify({ method: 'subscribe', subscription: { type: 'allMids' } }))
    }
  }

  subscribeTrades(coin: string, handler?: (data: unknown) => void) {
    if (handler) this.subscriptions.set(`trades:${coin}`, handler)
    if (this.isConnected && this.ws) {
      this.ws.send(
        JSON.stringify({ method: 'subscribe', subscription: { type: 'trades', coin } })
      )
    }
  }

  disconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer)
    this.ws?.close()
    this.isConnected = false
  }
}

export const hlWS = typeof window !== 'undefined' ? new HyperliquidWS() : null
