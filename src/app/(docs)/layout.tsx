'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { BookOpen, Key, Network, Box } from 'lucide-react'

const docsNav = [
  { name: '概览', href: '/docs', icon: BookOpen },
  { name: '认证方式', href: '/docs/authentication', icon: Key },
  { name: 'API 端点', href: '/docs/endpoints', icon: Network },
  { name: 'SDK 示例', href: '/docs/sdk', icon: Box },
]

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen">
      {/* 左侧导航 */}
      <aside className="w-64 border-r border-border shrink-0">
        <div className="p-6 border-b border-border">
          <Link href="/docs" className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">API 文档</span>
          </Link>
        </div>
        <nav className="p-4 space-y-1">
          {docsNav.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-text-secondary hover:bg-primary/5 hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* 右侧内容 */}
      <main className="flex-1 max-w-4xl mx-auto p-8">
        {children}
      </main>
    </div>
  )
}