'use client'

import { useState } from 'react'
import { Plus, MoreHorizontal, Edit, Trash2, Key } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { User } from '@/types/api'

const mockUsers: User[] = [
  { id: 'u-001', username: 'admin', email: 'admin@example.com', role: 'tenant_admin', tenantId: 't-001', status: 'active', createdAt: '2026-01-15' },
  { id: 'u-002', username: 'operator1', email: 'op@example.com', role: 'operator', tenantId: 't-001', status: 'active', createdAt: '2026-02-01' },
  { id: 'u-003', username: 'user1', email: 'user@example.com', role: 'user', tenantId: 't-001', status: 'active', createdAt: '2026-03-01' },
  { id: 'u-004', username: 'api_user', email: 'api@example.com', role: 'api_user', tenantId: 't-001', status: 'active', createdAt: '2026-03-15' },
]

const roleMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'error' }> = {
  super_admin: { label: '超级管理员', variant: 'error' },
  tenant_admin: { label: '租户管理员', variant: 'default' },
  operator: { label: '运营人员', variant: 'secondary' },
  user: { label: '普通用户', variant: 'secondary' },
  api_user: { label: 'API用户', variant: 'secondary' },
}

export default function UsersPage() {
  const [users] = useState<User[]>(mockUsers)
  const [search, setSearch] = useState('')

  const filtered = users.filter(u =>
    u.username.includes(search) || u.email.includes(search)
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">用户管理</h1>
          <p className="mt-1 text-sm text-text-secondary">管理系统用户和权限</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          新建用户
        </Button>
      </div>

      {/* 搜索 */}
      <div className="relative max-w-sm">
        <Input
          placeholder="搜索用户名或邮箱..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 用户列表 */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>用户</TableHead>
                <TableHead>邮箱</TableHead>
                <TableHead>角色</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-medium text-primary">
                          {user.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <span className="font-medium">{user.username}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-text-secondary">{user.email}</TableCell>
                  <TableCell>
                    <Badge variant={roleMap[user.role]?.variant || 'secondary'}>
                      {roleMap[user.role]?.label || user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'active' ? 'success' : 'secondary'}>
                      {user.status === 'active' ? '正常' : '停用'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-text-secondary">{user.createdAt}</TableCell>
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
                          <Key className="h-4 w-4 mr-2" />
                          重置密码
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