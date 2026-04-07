'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Bot, History, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

// Mock 会话列表
const sessions = [
  { id: '1', title: '产品咨询：如何开通企业版', lastMessage: '10分钟前' },
  { id: '2', title: '技术支持：API集成问题', lastMessage: '30分钟前' },
  { id: '3', title: '账单咨询：本月账单明细', lastMessage: '1小时前' },
]

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  const [selectedSession, setSelectedSession] = useState<string | null>('1')

  return (
    <div className="flex h-screen bg-background">
      {/* 左侧会话列表 */}
      <aside className="w-72 border-r border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary p-2">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-foreground">CortexHub</span>
          </div>
        </div>

        <div className="p-4">
          <Link href="/chat">
            <Button className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              新建会话
            </Button>
          </Link>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="px-4 py-2 text-xs font-medium text-text-muted uppercase">
            历史会话
          </div>
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => setSelectedSession(session.id)}
              className={cn(
                'w-full px-4 py-3 text-left hover:bg-primary/5 transition-colors',
                selectedSession === session.id && 'bg-primary/10'
              )}
            >
              <div className="flex items-start gap-3">
                <History className="h-4 w-4 mt-1 text-text-muted shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground truncate">
                    {session.title}
                  </div>
                  <div className="text-xs text-text-muted mt-1">
                    {session.lastMessage}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-border">
          <Link href="/dashboard/settings">
            <Button variant="ghost" className="w-full justify-start">
              <Settings className="h-4 w-4 mr-3" />
              设置
            </Button>
          </Link>
        </div>
      </aside>

      {/* 右侧聊天区域 */}
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  )
}