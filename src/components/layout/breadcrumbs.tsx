'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'

const nameMap: Record<string, string> = {
  overview: '运营仪表盘',
  knowledge: '知识库管理',
  intent: '意图树编辑',
  pipeline: '入库监控',
  trace: '链路追踪',
  model: '模型管理',
  tenant: '租户管理',
  users: '用户管理',
  settings: '系统设置',
  chat: '用户问答',
  docs: 'API 文档',
}

export function Breadcrumbs() {
  const pathname = usePathname()
  const segments = pathname.split('/').filter(Boolean)

  return (
    <nav className="flex items-center gap-2 text-sm">
      <Link
        href="/dashboard/overview"
        className="text-text-muted hover:text-foreground"
      >
        <Home className="h-4 w-4" />
      </Link>

      {segments.map((segment, index) => {
        const href = '/' + segments.slice(0, index + 1).join('/')
        const isLast = index === segments.length - 1
        const name = nameMap[segment] || segment

        return (
          <div key={href} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-text-muted" />
            {isLast ? (
              <span className="font-medium text-foreground">{name}</span>
            ) : (
              <Link
                href={href}
                className="text-text-muted hover:text-foreground"
              >
                {name}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}