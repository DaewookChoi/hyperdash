# HyperDash

**Hyperliquid 통합 DeFi 대시보드** — Zapper/DeBank 모델로 HL 생태계 전체를 한 화면에서.

## 기능

| 기능 | 설명 |
|------|------|
| 포트폴리오 | 총 자산, 미실현 손익, 증거금 현황, 파이차트 |
| 포지션 | 오픈 포지션, 미체결 주문, 체결 내역 |
| DeFi | HYPE 스테이킹, kHYPE, KNTQ, 스팟 잔고 |
| 시장 | 실시간 가격, 공포&탐욕 지수, 펀딩비 |
| 지갑 연결 | MetaMask + WalletConnect (wagmi v2) |
| 다국어 | 한국어 기본, 영어 전환 |
| 레퍼럴 | Hyperliquid 레퍼럴 링크 통합 |

## 기술 스택

- **Next.js 16** (App Router, Turbopack)
- **TypeScript** / **Tailwind CSS v4**
- **Hyperliquid REST API** (https://api.hyperliquid.xyz/info)
- **wagmi v2 + viem** (지갑 연결)
- **Recharts** (차트) / **Zustand** (상태 관리)
- **Supabase** (선택적 — 찜 목록, 레퍼럴 추적)

## 시작하기

```bash
npm install
cp .env.example .env.local   # 환경변수 설정 (Supabase/WC 선택사항)
npm run dev
```

`http://localhost:3000` 에서 지갑 주소 입력 또는 MetaMask 연결.

## 환경변수

| 변수 | 설명 | 필수 |
|------|------|------|
| NEXT_PUBLIC_SUPABASE_URL | Supabase 프로젝트 URL | 선택 |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Supabase anon key | 선택 |
| NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID | WalletConnect 프로젝트 ID | 선택 |
| NEXT_PUBLIC_REFERRAL_CODE | 레퍼럴 코드 (기본: HYPERDASH) | 선택 |

## 배포

```bash
npx vercel   # or: npm run build
```
