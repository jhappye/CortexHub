'use client'

import { useState } from 'react'
import { Building2, Plus, MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface Tenant {
  id: string
  name: string
  code: string
  plan: string
  status: 'active' | 'inactive'
  userCount: number
  createdAt: string
}

const mockTenants: Tenant[] = [
  { id: 't-001', name: '示例科技', code: 'demo', plan: '企业版', status: 'active', userCount: 25, createdAt: '2026-01-15' },
  { id: 't-002', name: '测试公司', code: 'test', plan: '基础版', status: 'active', userCount: 5, createdAt: '2026-03-01' },
  { id: 't-003', name: '停用租户', code: 'old', plan: '基础版', status: 'inactive', userCount: 0, createdAt: '2025-06-01' },
]

export default function TenantPage() {
  const [tenants] = useState<Tenant[]>(mockTenants)
  const [search, setSearch] = useState('')

  const filtered = tenants.filter(t =>
    t.name.includes(search) || t.code.includes(search)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">租户管理</h1>
          <p className="mt-1 text-sm text-text-secondary">管理系统租户</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          新建租户
        </Button>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-sm">
        <Input
          placeholder="搜索租户名称或代码..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 租户列表 */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>租户名称</TableHead>
                <TableHead>租户代码</TableHead>
                <TableHead>套餐</TableHead>
                <TableHead>用户数</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <Building2 className="h-4 w-4 text-primary" />
                      </div>
                      <span className="font-medium">{tenant.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{tenant.code}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{tenant.plan}</Badge>
                  </TableCell>
                  <TableCell>{tenant.userCount}</TableCell>
                  <TableCell>
                    <Badge variant={tenant.status === 'active' ? 'success' : 'secondary'}>
                      {tenant.status === 'active' ? '正常' : '已停用'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-text-secondary">{tenant.createdAt}</TableCell>
                  <TableCell>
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
                          <Building2 className="h-4 w-4 mr-2" />
                          租户配置
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-error">
                          <Trash2 className="h-4 w-4 mr-2" />
                          删除
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}