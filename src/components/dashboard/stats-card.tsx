import { cn } from '@/lib/utils'
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  change?: number
  icon: LucideIcon
  iconColor?: string
}

export function StatsCard({ title, value, change, icon: Icon, iconColor = 'text-primary' }: StatsCardProps) {
  const isPositive = change && change > 0

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm hover:shadow transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-text-secondary">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
          {change !== undefined && (
            <div className={cn('mt-2 flex items-center gap-1 text-sm', isPositive ? 'text-success' : 'text-error')}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{Math.abs(change)}%</span>
              <span className="text-text-muted">vs 上期</span>
            </div>
          )}
        </div>
        <div className={cn('rounded-lg bg-primary/10 p-3', iconColor)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  )
}
