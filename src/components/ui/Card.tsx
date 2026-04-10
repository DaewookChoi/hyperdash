'use client'

import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  glow?: boolean
  hover?: boolean
}

export function Card({ children, className, glow, hover }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-[#1e2535] bg-[#161b27] p-4',
        glow && 'card-glow',
        hover && 'transition-colors hover:border-[#2a3352] hover:bg-[#1a2030]',
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export function CardHeader({ title, subtitle, action, icon, className }: CardHeaderProps) {
  return (
    <div className={cn('mb-4 flex items-center justify-between', className)}>
      <div className="flex items-center gap-2">
        {icon && <span className="text-[#8b99b5]">{icon}</span>}
        <div>
          <h3 className="text-sm font-semibold text-[#e2e8f0]">{title}</h3>
          {subtitle && <p className="text-xs text-[#8b99b5]">{subtitle}</p>}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
