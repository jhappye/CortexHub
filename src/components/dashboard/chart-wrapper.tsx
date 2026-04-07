'use client'

import { cn } from '@/lib/utils'

interface ChartWrapperProps {
  title: string
  children: React.ReactNode
  className?: string
}

export function ChartWrapper({ title, children, className }: ChartWrapperProps) {
  return (
    <div className={cn('rounded-lg border border-border bg-card p-5 shadow-sm', className)}>
      <h3 className="text-base font-medium text-foreground">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  )
}
