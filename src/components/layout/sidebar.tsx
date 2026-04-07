'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard,
  BookOpen,
  GitBranch,
  Workflow,
  GitCommitHorizontal,
  Bot,
  Building2,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'

const navigation = [
  { name: '运营仪表盘', href: '/dashboard/overview', icon: LayoutDashboard },
  { name: '知识库管理', href: '/dashboard/knowledge', icon: BookOpen },
  { name: '意图树编辑', href: '/dashboard/intent', icon: GitBranch },
  { name: '入库监控', href: '/dashboard/pipeline', icon: Workflow },
  { name: '链路追踪', href: '/dashboard/trace', icon: GitCommitHorizontal },
  { name: '模型管理', href: '/dashboard/model', icon: Bot },
  { name: '租户管理', href: '/dashboard/tenant', icon: Building2 },
  { name: '用户管理', href: '/dashboard/users', icon: Users },
  { name: '系统设置', href: '/dashboard/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'flex flex-col border-r border-border bg-card transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo 区域 */}
      <div className="flex h-16 items-center border-b border-border px-4">
        {!collapsed && (
          <span className="text-lg font-semibold text-foreground">CortexHub</span>
        )}
        {collapsed && (
          <span className="mx-auto text-lg font-semibold text-primary">CH</span>
        )}
      </div>

      {/* 导航菜单 */}
      <nav className="flex-1 space-y-1 p-2">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:bg-primary/5 hover:text-foreground'
              )}
              title={collapsed ? item.name : undefined}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      {/* 折叠按钮 */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex h-12 items-center justify-center border-t border-border text-text-muted hover:text-foreground"
      >
        {collapsed ? (
          <ChevronRight className="h-5 w-5" />
        ) : (
          <ChevronLeft className="h-5 w-5" />
        )}
      </button>
    </aside>
  )
}