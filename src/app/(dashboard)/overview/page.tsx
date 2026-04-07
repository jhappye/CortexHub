'use client'

import { MessageSquare, Bot, BookOpen, ThumbsUp, Clock, AlertCircle } from 'lucide-react'
import { StatsCard } from '@/components/dashboard/stats-card'
import { ChartWrapper } from '@/components/dashboard/chart-wrapper'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Mock 数据
const statsData = [
  { title: '今日问答', value: '1,234', change: 12.5, icon: MessageSquare },
  { title: '模型调用', value: '45.2K', change: 8.3, icon: Bot },
  { title: '知识库文档', value: '3,456', change: -2.1, icon: BookOpen },
  { title: '满意度', value: '96.8%', change: 1.2, icon: ThumbsUp },
]

const recentTraces = [
  { id: 'trace-001', intent: '产品咨询', query: '如何开通企业版？', time: '2.3s', status: 'success' },
  { id: 'trace-002', intent: '技术支持', query: 'API调用报错500', time: '1.8s', status: 'success' },
  { id: 'trace-003', intent: '账单咨询', query: '本月账单明细', time: '3.1s', status: 'failed' },
  { id: 'trace-004', intent: '产品咨询', query: '支持哪些支付方式', time: '2.0s', status: 'success' },
]

const systemHealth = [
  { name: 'API 服务', status: 'healthy' },
  { name: '向量数据库', status: 'healthy' },
  { name: '模型服务', status: 'degraded' },
  { name: '消息队列', status: 'healthy' },
]

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">运营仪表盘</h1>
        <p className="mt-1 text-sm text-text-secondary">实时监控系统运行状态和业务数据</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statsData.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 图表区域 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartWrapper title="问答趋势">
          {/* 使用 Recharts 渲染趋势图 */}
          <div className="flex items-center justify-center h-64 text-text-muted">
            趋势图表区域
          </div>
        </ChartWrapper>

        <ChartWrapper title="意图分布">
          <div className="flex items-center justify-center h-64 text-text-muted">
            饼图区域
          </div>
        </ChartWrapper>
      </div>

      {/* 链路追踪和系统健康 */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartWrapper title="最近链路">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>意图</TableHead>
                <TableHead>Query</TableHead>
                <TableHead>耗时</TableHead>
                <TableHead>状态</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentTraces.map((trace) => (
                <TableRow key={trace.id}>
                  <TableCell className="font-mono text-xs">{trace.id}</TableCell>
                  <TableCell>{trace.intent}</TableCell>
                  <TableCell className="max-w-xs truncate">{trace.query}</TableCell>
                  <TableCell>
                    <Clock className="inline h-3 w-3 mr-1" />
                    {trace.time}
                  </TableCell>
                  <TableCell>
                    <Badge variant={trace.status === 'success' ? 'success' : 'error'}>
                      {trace.status === 'success' ? '成功' : '失败'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ChartWrapper>

        <ChartWrapper title="系统健康">
          <div className="space-y-4">
            {systemHealth.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="text-sm">{item.name}</span>
                <Badge variant={item.status === 'healthy' ? 'success' : 'warning'}>
                  {item.status === 'healthy' ? (
                    <>
                      <span className="mr-1 inline-block h-2 w-2 rounded-full bg-success" />
                      正常
                    </>
                  ) : (
                    <>
                      <AlertCircle className="mr-1 h-3 w-3" />
                      降级
                    </>
                  )}
                </Badge>
              </div>
            ))}
          </div>
        </ChartWrapper>
      </div>
    </div>
  )
}
