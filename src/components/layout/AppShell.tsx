'use client'

import { useAppStore } from '@/store/app'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { sidebarOpen } = useAppStore()

  return (
    <div className="flex h-full">
      <Sidebar />
      <div
        className="flex flex-1 flex-col min-w-0 transition-all duration-300"
        style={{ paddingLeft: sidebarOpen ? '14rem' : '4rem' }}
      >
        <Header />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
