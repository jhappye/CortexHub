'use client'

import { Bell, Search, LogOut } from 'lucide-react'
import { Breadcrumbs } from './breadcrumbs'

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-6">
      <Breadcrumbs />

      <div className="flex items-center gap-4">
        {/* 搜索 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="搜索..."
            className="h-9 w-64 rounded-lg border border-border bg-card pl-9 pr-4 text-sm placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* 通知 */}
        <button className="relative rounded-lg p-2 text-text-secondary hover:bg-primary/5">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-error" />
        </button>

        {/* 用户菜单 */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium">管理员</div>
            <div className="text-xs text-text-muted">tenant-admin</div>
          </div>
          <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-medium text-primary">A</span>
          </div>
          <button className="rounded-lg p-2 text-text-secondary hover:bg-primary/5">
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}