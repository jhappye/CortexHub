'use client'

import { useState } from 'react'
import { Bot, Plus, Settings, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { ModelConfig } from '@/types/api'

// Mock 数据
const mockModels: ModelConfig[] = [
  { id: 'model-001', name: 'GPT-4', provider: 'openai', modelName: 'gpt-4', status: 'active', priority: 1 },
  { id: 'model-002', name: 'GPT-3.5', provider: 'openai', modelName: 'gpt-3.5-turbo', status: 'active', priority: 2 },
  { id: 'model-003', name: '通义千问', provider: 'dashscope', modelName: 'qwen-turbo', status: 'active', priority: 3 },
  { id: 'model-004', name: '本地模型', provider: 'ollama', modelName: 'llama2', status: 'inactive', priority: 4 },
]

const providerMap: Record<string, string> = {
  openai: 'OpenAI',
  dashscope: '百炼（阿里云）',
  siliconflow: 'SiliconFlow',
  ollama: 'Ollama',
  vllm: 'vLLM',
}

export default function ModelPage() {
  const [models] = useState<ModelConfig[]>(mockModels)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">模型管理</h1>
          <p className="mt-1 text-sm text-text-secondary">配置和管理 AI 模型供应商</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          添加模型
        </Button>
      </div>

      {/* 统计 */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-success/10 p-3">
              <CheckCircle className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{models.filter(m => m.status === 'active').length}</p>
              <p className="text-sm text-text-secondary">在线模型</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-error/10 p-3">
              <XCircle className="h-5 w-5 text-error" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{models.filter(m => m.status === 'inactive').length}</p>
              <p className="text-sm text-text-secondary">离线模型</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-4">
            <div className="rounded-lg bg-primary/10 p-3">
              <Bot className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-semibold">{models.length}</p>
              <p className="text-sm text-text-secondary">模型总数</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 模型列表 */}
      <Card>
        <CardHeader>
          <CardTitle>模型列表</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>名称</TableHead>
                <TableHead>供应商</TableHead>
                <TableHead>模型</TableHead>
                <TableHead>优先级</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {models.map((model) => (
                <TableRow key={model.id}>
                  <TableCell className="font-medium">{model.name}</TableCell>
                  <TableCell>{providerMap[model.provider] || model.provider}</TableCell>
                  <TableCell className="font-mono text-xs">{model.modelName}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">P{model.priority}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={model.status === 'active' ? 'success' : 'secondary'}>
                      {model.status === 'active' ? '在线' : '离线'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        {model.status === 'active' ? '禁用' : '启用'}
                      </Button>
                    </div>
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