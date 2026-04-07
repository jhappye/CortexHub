'use client'

import { useState } from 'react'
import { Plus, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { IntentTree } from '@/components/dashboard/intent-tree'
import type { IntentNode } from '@/types/api'

// Mock 数据
const mockIntentTree: IntentNode[] = [
  {
    id: 'domain-1',
    name: '产品咨询',
    type: 'domain',
    children: [
      {
        id: 'cat-1',
        name: '功能介绍',
        type: 'category',
        children: [
          { id: 'topic-1', name: '如何开通', type: 'topic', confidenceThreshold: 0.8 },
          { id: 'topic-2', name: '价格咨询', type: 'topic', confidenceThreshold: 0.85 },
        ],
      },
      { id: 'cat-2', name: '使用方法', type: 'category', children: [] },
    ],
  },
  {
    id: 'domain-2',
    name: '技术支持',
    type: 'domain',
    children: [],
  },
]

export default function IntentPage() {
  const [selectedNode, setSelectedNode] = useState<IntentNode | null>(null)

  return (
    <div className="flex gap-6 h-[calc(100vh-180px)]">
      {/* 左侧：意图树 */}
      <Card className="w-80 shrink-0">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">意图分类</CardTitle>
            <Button size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="overflow-auto">
          <IntentTree
            nodes={mockIntentTree}
            onSelect={setSelectedNode}
            selectedId={selectedNode?.id}
          />
        </CardContent>
      </Card>

      {/* 右侧：意图配置 */}
      <Card className="flex-1">
        {selectedNode ? (
          <>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedNode.name}</CardTitle>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  编辑
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-text-secondary">类型</label>
                  <p className="font-medium">
                    {selectedNode.type === 'domain' ? '领域' : selectedNode.type === 'category' ? '类目' : '话题'}
                  </p>
                </div>
                {selectedNode.confidenceThreshold && (
                  <div>
                    <label className="text-sm text-text-secondary">置信度阈值</label>
                    <p className="font-medium">{(selectedNode.confidenceThreshold * 100).toFixed(0)}%</p>
                  </div>
                )}
              </div>
              {selectedNode.guidanceText && (
                <div>
                  <label className="text-sm text-text-secondary">引导话术</label>
                  <p className="font-medium">{selectedNode.guidanceText}</p>
                </div>
              )}
            </CardContent>
          </>
        ) : (
          <CardContent className="flex items-center justify-center h-full text-text-muted">
            选择一个意图节点进行配置
          </CardContent>
        )}
      </Card>
    </div>
  )
}