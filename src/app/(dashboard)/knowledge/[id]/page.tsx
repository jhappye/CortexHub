'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Upload, Settings, FileText, GitBranch } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const datasets = [
  { id: 'ds-001', name: '产品FAQ', status: 'active', chunkCount: 450, updatedAt: '2026-04-07' },
  { id: 'ds-002', name: '功能介绍', status: 'active', chunkCount: 320, updatedAt: '2026-04-06' },
  { id: 'ds-003', name: '定价方案', status: 'active', chunkCount: 120, updatedAt: '2026-04-05' },
]

export default function KnowledgeDetailPage() {
  const params = useParams()
  const kbId = params.id

  return (
    <div className="space-y-6">
      {/* 返回按钮 */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard/knowledge">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">产品知识库</h1>
          <p className="text-sm text-text-secondary">ID: {kbId}</p>
        </div>
        <Badge variant="success">正常</Badge>
      </div>

      {/* 操作按钮 */}
      <div className="flex gap-3">
        <Button>
          <Upload className="h-4 w-4 mr-2" />
          上传文档
        </Button>
        <Button variant="outline">
          <Settings className="h-4 w-4 mr-2" />
          知识库设置
        </Button>
      </div>

      {/* 数据集列表 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            数据集
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>名称</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>段落数</TableHead>
                <TableHead>更新时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {datasets.map((ds) => (
                <TableRow key={ds.id}>
                  <TableCell className="font-medium">{ds.name}</TableCell>
                  <TableCell>
                    <Badge variant="success">{ds.status === 'active' ? '正常' : '停用'}</Badge>
                  </TableCell>
                  <TableCell>{ds.chunkCount}</TableCell>
                  <TableCell>{ds.updatedAt}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">编辑</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 关联意图 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitBranch className="h-5 w-5" />
            关联意图
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-text-secondary">暂无关联的意图分类</p>
          <Button variant="outline" className="mt-4">
            配置关联意图
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}