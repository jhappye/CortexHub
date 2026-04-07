'use client'

import { useState } from 'react'
import { Workflow, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { PipelineList } from '@/components/dashboard/pipeline-list'
import type { PipelineTask } from '@/types/api'

// Mock 数据
const mockTasks: PipelineTask[] = [
  {
    id: 'pipe-001',
    name: '产品文档入库',
    status: 'running',
    progress: 67,
    startedAt: '2026-04-07 10:30:00',
  },
  {
    id: 'pipe-002',
    name: 'FAQ 文档同步',
    status: 'success',
    progress: 100,
    startedAt: '2026-04-07 09:15:00',
    completedAt: '2026-04-07 09:45:00',
  },
  {
    id: 'pipe-003',
    name: '技术文档解析',
    status: 'failed',
    progress: 45,
    startedAt: '2026-04-07 08:00:00',
    errorMessage: '文件格式不支持，请上传 PDF、Word 或 Markdown 格式',
  },
  {
    id: 'pipe-004',
    name: '客服话术入库',
    status: 'pending',
    progress: 0,
  },
]

export default function PipelinePage() {
  const [tasks] = useState<PipelineTask[]>(mockTasks)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">入库监控</h1>
          <p className="mt-1 text-sm text-text-secondary">监控文档 ETL Pipeline 执行状态</p>
        </div>
        <Button variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          刷新状态
        </Button>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-primary">12</p>
            <p className="text-sm text-text-secondary">总任务数</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-success">8</p>
            <p className="text-sm text-text-secondary">成功</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-warning">3</p>
            <p className="text-sm text-text-secondary">进行中</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-semibold text-error">1</p>
            <p className="text-sm text-text-secondary">失败</p>
          </CardContent>
        </Card>
      </div>

      {/* 任务列表 */}
      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Workflow className="h-5 w-5" />
            <h2 className="text-lg font-medium">Pipeline 任务</h2>
          </div>
          <PipelineList tasks={tasks} onRetry={(id) => console.log('retry', id)} />
        </CardContent>
      </Card>
    </div>
  )
}