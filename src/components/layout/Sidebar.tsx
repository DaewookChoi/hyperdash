'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useLocale } from '@/hooks/useLocale'
import {
  LayoutDashboard,
  TrendingUp,
  Coins,
  BarChart2,
  History,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react'
import { useAppStore } from '@/store/app'

const navItems = [
  { key: 'nav.dashboard', href: '/', icon: LayoutDashboard },
  { key: 'nav.positions', href: '/positions', icon: TrendingUp },
  { key: 'nav.defi', href: '/defi', icon: Coins },
  { key: 'nav.market', href: '/market', icon: BarChart2 },
  { key: 'nav.history', href: '/history', icon: History },
]

export function Sidebar() {
  const pathname = usePathname()
  const { t } = useLocale()
  const { sidebarOpen, setSidebarOpen, referralCode } = useAppStore()

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-[#1e2535] bg-[#0d0f14] transition-all duration-300',
          sidebarOpen ? 'w-56' : 'w-16'
        )}
      >
        {/* Logo */}
        <div className="flex h-14 items-center justify-between px-4 border-b border-[#1e2535]">
          {sidebarOpen && (
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-500/20">
                <Zap className="h-4 w-4 text-green-400" />
              </div>
              <span className="font-bold text-sm gradient-text">HyperDash</span>
            </Link>
          )}
          {!sidebarOpen && (
            <Link href="/" className="mx-auto">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-500/20">
                <Zap className="h-4 w-4 text-green-400" />
              </div>
            </Link>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={cn(
              'flex h-6 w-6 items-center justify-center rounded-md text-[#8b99b5] hover:bg-[#1e2535] hover:text-[#e2e8f0] transition-colors',
              !sidebarOpen && 'hidden'
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Expand button when collapsed */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="mx-auto mt-2 flex h-6 w-6 items-center justify-center rounded-md text-[#8b99b5] hover:bg-[#1e2535] hover:text-[#e2e8f0] transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}

        {/* Nav */}
        <nav className="flex-1 space-y-1 p-2 mt-2">
          {navItems.map(({ key, href, icon: Icon }) => {
            const isActive = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-green-500/10 text-green-400'
                    : 'text-[#8b99b5] hover:bg-[#1e2535] hover:text-[#e2e8f0]',
                  !sidebarOpen && 'justify-center px-2'
                )}
                title={!sidebarOpen ? t(key) : undefined}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {sidebarOpen && <span>{t(key)}</span>}
              </Link>
            )
          })}
        </nav>

        {/* Referral CTA */}
        <div className="p-3 border-t border-[#1e2535]">
          {sidebarOpen ? (
            <a
              href={`https://app.hyperliquid.xyz/join/${referralCode}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2.5 text-xs text-green-400 hover:bg-green-500/20 transition-colors border border-green-500/20"
            >
              <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
              <span>HL에서 트레이딩 시작</span>
            </a>
          ) : (
            <a
              href={`https://app.hyperliquid.xyz/join/${referralCode}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-colors"
              title="HL에서 트레이딩 시작"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </aside>
    </>
  )
}
