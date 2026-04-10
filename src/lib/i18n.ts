export type Locale = 'ko' | 'en'

export const translations = {
  ko: {
    // Navigation
    nav: {
      dashboard: '대시보드',
      positions: '포지션',
      defi: 'DeFi',
      market: '시장',
      history: '거래내역',
    },
    // Header
    header: {
      enterAddress: '지갑 주소 입력',
      connectWallet: '지갑 연결',
      disconnect: '연결 해제',
      language: '언어',
      search: '주소 검색...',
      searchPlaceholder: '0x... 지갑 주소 입력',
      invalidAddress: '올바른 이더리움 주소를 입력하세요',
    },
    // Portfolio
    portfolio: {
      title: '포트폴리오',
      totalValue: '총 자산',
      unrealizedPnl: '미실현 손익',
      availableBalance: '사용 가능 잔고',
      marginUsed: '사용 증거금',
      positions: '포지션',
      assetAllocation: '자산 배분',
      noAddress: '지갑 주소를 입력하세요',
      noAddressDesc: '위에서 지갑 주소를 입력하거나 지갑을 연결하면 포트폴리오를 확인할 수 있습니다.',
    },
    // Positions
    positions: {
      title: '오픈 포지션',
      openOrders: '미체결 주문',
      recentFills: '최근 체결',
      coin: '종목',
      side: '방향',
      size: '수량',
      entryPrice: '진입가',
      markPrice: '현재가',
      liqPrice: '청산가',
      pnl: '손익',
      leverage: '레버리지',
      value: '가치',
      long: '롱',
      short: '숏',
      noPositions: '오픈 포지션 없음',
      price: '주문가',
      filled: '체결',
      status: '상태',
      time: '시간',
      buy: '매수',
      sell: '매도',
      fee: '수수료',
      noOrders: '미체결 주문 없음',
      noFills: '체결 내역 없음',
    },
    // DeFi
    defi: {
      title: 'DeFi 포지션',
      staking: '스테이킹',
      stakingBalance: '스테이킹 잔고',
      stakingRewards: '예상 연수익',
      hyperEvm: 'HyperEVM 토큰',
      spotBalances: '스팟 잔고',
      token: '토큰',
      balance: '잔고',
      value: '가치',
      apy: 'APY',
      noBalances: '잔고 없음',
    },
    // Market
    market: {
      title: '시장 현황',
      price: '가격',
      change24h: '24h 변동',
      volume24h: '24h 거래량',
      openInterest: '미결제 약정',
      fundingRate: '펀딩비',
      fearGreed: '공포 & 탐욕 지수',
      fearGreedDesc: '현재 시장 심리',
      extreme_fear: '극단적 공포',
      fear: '공포',
      neutral: '중립',
      greed: '탐욕',
      extreme_greed: '극단적 탐욕',
      topCoins: '주요 자산',
    },
    // CTA
    cta: {
      startTrading: 'Hyperliquid에서 트레이딩 시작',
      startTradingDesc: '수수료 할인 레퍼럴 링크로 가입하세요',
      referralBonus: '가입 보너스 받기',
      referralCode: '레퍼럴 코드',
    },
    // Common
    common: {
      loading: '로딩 중...',
      error: '오류 발생',
      retry: '다시 시도',
      copy: '복사',
      copied: '복사됨',
      krw: 'KRW 환산',
      noData: '데이터 없음',
    },
  },
  en: {
    nav: {
      dashboard: 'Dashboard',
      positions: 'Positions',
      defi: 'DeFi',
      market: 'Market',
      history: 'History',
    },
    header: {
      enterAddress: 'Enter wallet address',
      connectWallet: 'Connect Wallet',
      disconnect: 'Disconnect',
      language: 'Language',
      search: 'Search address...',
      searchPlaceholder: 'Enter 0x... wallet address',
      invalidAddress: 'Please enter a valid Ethereum address',
    },
    portfolio: {
      title: 'Portfolio',
      totalValue: 'Total Value',
      unrealizedPnl: 'Unrealized PnL',
      availableBalance: 'Available Balance',
      marginUsed: 'Margin Used',
      positions: 'Positions',
      assetAllocation: 'Asset Allocation',
      noAddress: 'Enter a wallet address',
      noAddressDesc: 'Enter a wallet address above or connect your wallet to view your portfolio.',
    },
    positions: {
      title: 'Open Positions',
      openOrders: 'Open Orders',
      recentFills: 'Recent Fills',
      coin: 'Coin',
      side: 'Side',
      size: 'Size',
      entryPrice: 'Entry Price',
      markPrice: 'Mark Price',
      liqPrice: 'Liq. Price',
      pnl: 'PnL',
      leverage: 'Leverage',
      value: 'Value',
      long: 'Long',
      short: 'Short',
      noPositions: 'No open positions',
      price: 'Price',
      filled: 'Filled',
      status: 'Status',
      time: 'Time',
      buy: 'Buy',
      sell: 'Sell',
      fee: 'Fee',
      noOrders: 'No open orders',
      noFills: 'No recent fills',
    },
    defi: {
      title: 'DeFi Positions',
      staking: 'Staking',
      stakingBalance: 'Staking Balance',
      stakingRewards: 'Est. Annual Yield',
      hyperEvm: 'HyperEVM Tokens',
      spotBalances: 'Spot Balances',
      token: 'Token',
      balance: 'Balance',
      value: 'Value',
      apy: 'APY',
      noBalances: 'No balances',
    },
    market: {
      title: 'Market Overview',
      price: 'Price',
      change24h: '24h Change',
      volume24h: '24h Volume',
      openInterest: 'Open Interest',
      fundingRate: 'Funding Rate',
      fearGreed: 'Fear & Greed Index',
      fearGreedDesc: 'Current market sentiment',
      extreme_fear: 'Extreme Fear',
      fear: 'Fear',
      neutral: 'Neutral',
      greed: 'Greed',
      extreme_greed: 'Extreme Greed',
      topCoins: 'Top Assets',
    },
    cta: {
      startTrading: 'Start Trading on Hyperliquid',
      startTradingDesc: 'Sign up with our referral link for fee discounts',
      referralBonus: 'Claim Signup Bonus',
      referralCode: 'Referral Code',
    },
    common: {
      loading: 'Loading...',
      error: 'Error occurred',
      retry: 'Retry',
      copy: 'Copy',
      copied: 'Copied',
      krw: 'KRW Value',
      noData: 'No data',
    },
  },
}

export type TranslationKeys = typeof translations.ko

export function t(locale: Locale, path: string): string {
  const keys = path.split('.')
  let current: unknown = translations[locale]
  for (const key of keys) {
    if (current && typeof current === 'object' && key in (current as object)) {
      current = (current as Record<string, unknown>)[key]
    } else {
      return path
    }
  }
  return typeof current === 'string' ? current : path
}
