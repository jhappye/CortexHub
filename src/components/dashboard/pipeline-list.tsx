'use client'

import { Play, Pause, RotateCcw, FileText, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { PipelineTask } from '@/types/api'

interface PipelineListProps {
  tasks: PipelineTask[]
  onRetry: (taskId: string) => void
}

const statusConfig = {
  pending: { label: '等待中', variant: 'secondary' as const, icon: Clock },
  running: { label: '运行中', variant: 'warning' as const, icon: Play },
  success: { label: '成功', variant: 'success' as const, icon: CheckCircle },
  failed: { label: '失败', variant: 'error' as const, icon: XCircle },
}

export function PipelineList({ tasks, onRetry }: PipelineListProps) {
  return (
    <div className="space-y-4">
      {tasks.map((task) => {
        const config = statusConfig[task.status]
        const StatusIcon = config.icon

        return (
          <Card key={task.id} className="hover:shadow transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={cn(
                    'rounded-lg p-2',
                    task.status === 'running' ? 'bg-warning/10' :
                    task.status === 'success' ? 'bg-success/10' :
                    task.status === 'failed' ? 'bg-error/10' : 'bg-secondary-100'
                  )}>
                    <FileText className={cn(
                      'h-5 w-5',
                      task.status === 'running' ? 'text-warning' :
                      task.status === 'success' ? 'text-success' :
                      task.status === 'failed' ? 'text-error' : 'text-text-muted'
                    )} />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">{task.name}</h3>
                    <div className="flex items-center gap-3 mt-2 text-sm text-text-secondary">
                      <Badge variant={config.variant}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {config.label}
                      </Badge>
                      {task.startedAt && <span>开始于 {task.startedAt}</span>}
                      {task.completedAt && <span>完成于 {task.completedAt}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {task.status === 'running' && (
                    <Button variant="outline" size="sm">
                      <Pause className="h-4 w-4 mr-1" />
                      暂停
                    </Button>
                  )}
                  {task.status === 'failed' && (
                    <Button variant="outline" size="sm" onClick={() => onRetry(task.id)}>
                      <RotateCcw className="h-4 w-4 mr-1" />
                      重试
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    查看日志
                  </Button>
                </div>
              </div>

              {/* 进度条 */}
              {(task.status === 'running' || task.status === 'success') && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-text-secondary">进度</span>
                    <span className="font-medium">{task.progress}%</span>
                  </div>
                  <div className="h-2 bg-secondary-100 rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full transition-all duration-300 rounded-full',
                        task.status === 'success' ? 'bg-success' : 'bg-primary'
                      )}
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* 错误信息 */}
              {task.status === 'failed' && task.errorMessage && (
                <div className="mt-4 p-3 rounded-lg bg-error/5 border border-error/20">
                  <p className="text-sm text-error">{task.errorMessage}</p>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}