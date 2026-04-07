'use client'

import { useState } from 'react'
import { Search, Clock, GitCommitHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { Trace } from '@/types/api'

// Mock 数据
const mockTraces: Trace[] = [
  {
    id: 'trace-001',
    conversationId: 'conv-001',
    userId: 'user-001',
    intent: '产品咨询',
    rewrite: '如何开通企业版？',
    retrieval: { query: '开通企业版', docs: 5, time: 120 },
    generation: { model: 'gpt-4', tokens: 256, time: 890 },
    createdAt: '2026-04-07 10:30:00',
  },
  {
    id: 'trace-002',
    conversationId: 'conv-001',
    userId: 'user-001',
    intent: '技术支持',
    rewrite: 'API调用报错500',
    retrieval: { query: 'API 500 error', docs: 3, time: 98 },
    generation: { model: 'gpt-4', tokens: 189, time: 756 },
    createdAt: '2026-04-07 10:35:00',
  },
]

export default function TracePage() {
  const [search, setSearch] = useState('')
  const [selectedTrace, setSelectedTrace] = useState<Trace | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">链路追踪</h1>
        <p className="mt-1 text-sm text-text-secondary">追踪每个问答请求的全链路执行情况</p>
      </div>

      {/* 搜索 */}
      <div className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <Input
            placeholder="搜索 Trace ID 或会话 ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* 左侧：Trace 列表 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GitCommitHorizontal className="h-5 w-5" />
              链路列表
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trace ID</TableHead>
                  <TableHead>意图</TableHead>
                  <TableHead>耗时</TableHead>
                  <TableHead>时间</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockTraces.map((trace) => {
                  const totalTime = (trace.retrieval?.time || 0) + (trace.generation?.time || 0)
                  return (
                    <TableRow
                      key={trace.id}
                      className="cursor-pointer hover:bg-primary/5"
                      onClick={() => setSelectedTrace(trace)}
                    >
                      <TableCell className="font-mono text-xs">{trace.id}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{trace.intent}</Badge>
                      </TableCell>
                      <TableCell>
                        <Clock className="inline h-3 w-3 mr-1 text-text-muted" />
                        {(totalTime / 1000).toFixed(1)}s
                      </TableCell>
                      <TableCell className="text-text-secondary text-xs">
                        {trace.createdAt}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* 右侧：Trace 详情 */}
        <Card>
          <CardHeader>
            <CardTitle>链路详情</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedTrace ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-text-secondary">原始问题</label>
                  <p className="font-medium mt-1">{selectedTrace.rewrite}</p>
                </div>

                <div className="border-l-2 border-primary pl-4 space-y-4">
                  {/* 意图识别 */}
                  <div>
                    <div className="flex items-center gap-2 text-xs text-text-muted mb-1">
                      <Badge variant="default">意图识别</Badge>
                    </div>
                    <p className="text-sm">{selectedTrace.intent}</p>
                  </div>

                  {/* 检索 */}
                  {selectedTrace.retrieval && (
                    <div>
                      <div className="flex items-center gap-2 text-xs text-text-muted mb-1">
                        <Badge variant="default">检索</Badge>
                        <span>{selectedTrace.retrieval.time}ms</span>
                      </div>
                      <p className="text-sm">检索到 {selectedTrace.retrieval.docs} 个文档</p>
                      <p className="text-xs text-text-secondary mt-1">
                        Query: {selectedTrace.retrieval.query}
                      </p>
                    </div>
                  )}

                  {/* 生成 */}
                  {selectedTrace.generation && (
                    <div>
                      <div className="flex items-center gap-2 text-xs text-text-muted mb-1">
                        <Badge variant="default">生成</Badge>
                        <span>{selectedTrace.generation.time}ms</span>
                      </div>
                      <p className="text-sm">
                        模型: {selectedTrace.generation.model} | Token: {selectedTrace.generation.tokens}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-text-muted">
                选择一条链路查看详情
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
