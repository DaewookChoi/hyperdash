'use client'

import dynamic from 'next/dynamic'

// Sidebar uses zustand store (client-only)
export const DynamicSidebar = dynamic(
  () => import('./Sidebar').then((mod) => ({ default: mod.Sidebar })),
  { ssr: false }
)
