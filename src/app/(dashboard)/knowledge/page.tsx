'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Search, MoreHorizontal, BookOpen, Edit, Trash2, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

// Mock 数据
const knowledgeBases: Array<{
  id: string
  name: string
  description: string
  status: 'active' | 'syncing' | 'inactive'
  docCount: number
  chunkCount: number
  updatedAt: string
}> = [
  { id: 'kb-001', name: '产品知识库', description: '产品功能、定价、常见问题', status: 'active', docCount: 156, chunkCount: 2340, updatedAt: '2026-04-07 10:30' },
  { id: 'kb-002', name: '技术支持知识库', description: 'API文档、技术方案、故障排查', status: 'active', docCount: 89, chunkCount: 1560, updatedAt: '2026-04-06 15:20' },
  { id: 'kb-003', name: '客服话术库', description: '客服标准话术、应对策略', status: 'syncing', docCount: 234, chunkCount: 890, updatedAt: '2026-04-05 09:15' },
  { id: 'kb-004', name: '企业介绍', description: '公司介绍、发展历程、企业文化', status: 'inactive', docCount: 45, chunkCount: 320, updatedAt: '2026-04-01 14:00' },
]

const statusMap: Record<'active' | 'syncing' | 'inactive', { label: string; variant: 'success' | 'warning' | 'secondary' }> = {
  active: { label: '正常', variant: 'success' },
  syncing: { label: '同步中', variant: 'warning' },
  inactive: { label: '已停用', variant: 'secondary' },
}

export default function KnowledgePage() {
  const [search, setSearch] = useState('')

  const filteredList = knowledgeBases.filter(kb =>
    kb.name.includes(search) || kb.description.includes(search)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">知识库管理</h1>
          <p className="mt-1 text-sm text-text-secondary">管理知识库文档和数据集</p>
        </div>
        <Link href="/dashboard/knowledge/create">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            新建知识库
          </Button>
        </Link>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <Input
            placeholder="搜索知识库..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* 知识库列表 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredList.map((kb) => (
          <Card key={kb.id} className="hover:shadow transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <Link
                      href={`/dashboard/knowledge/${kb.id}`}
                      className="font-medium text-foreground hover:text-primary"
                    >
                      {kb.name}
                    </Link>
                    <p className="text-sm text-text-secondary">{kb.description}</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2" />
                      编辑
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Upload className="h-4 w-4 mr-2" />
                      上传文档
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-error">
                      <Trash2 className="h-4 w-4 mr-2" />
                      删除
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mt-4 flex items-center gap-4 text-sm text-text-secondary">
                <span>{kb.docCount} 文档</span>
                <span>{kb.chunkCount} 段落</span>
                <span>{kb.updatedAt}</span>
              </div>

              <div className="mt-4">
                <Badge variant={statusMap[kb.status].variant}>
                  {statusMap[kb.status].label}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}