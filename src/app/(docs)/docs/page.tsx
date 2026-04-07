'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const baseUrl = 'https://api.cortexhub.com/v1'

export default function DocsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">API 概览</h1>
        <p className="mt-2 text-text-secondary">
          CortexHub API 采用 RESTful 风格，支持 OAuth 2.0 认证。
        </p>
      </div>

      {/* 基础信息 */}
      <Card>
        <CardHeader>
          <CardTitle>基础信息</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-text-muted">Base URL</span>
              <p className="font-mono text-foreground">{baseUrl}</p>
            </div>
            <div>
              <span className="text-text-muted">协议</span>
              <p className="text-foreground">HTTPS</p>
            </div>
            <div>
              <span className="text-text-muted">数据格式</span>
              <p className="text-foreground">JSON</p>
            </div>
            <div>
              <span className="text-text-muted">字符编码</span>
              <p className="text-foreground">UTF-8</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 认证 */}
      <Card>
        <CardHeader>
          <CardTitle>认证</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-text-secondary mb-4">
            所有 API 请求需要携带 Access Token，放在 Header 中：
          </p>
          <pre className="bg-secondary-100 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`Authorization: Bearer YOUR_ACCESS_TOKEN`}
          </pre>
        </CardContent>
      </Card>

      {/* 快速开始 */}
      <Card>
        <CardHeader>
          <CardTitle>快速开始</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-sm font-medium mb-2">1. 获取 Access Token</h4>
            <pre className="bg-secondary-100 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`curl -X POST ${baseUrl}/auth/token \\
  -H "Content-Type: application/json" \\
  -d '{"api_key": "your-api-key"}'`}
            </pre>
          </div>
          <div>
            <h4 className="text-sm font-medium mb-2">2. 发送问答请求</h4>
            <pre className="bg-secondary-100 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`curl -X POST ${baseUrl}/chat/completions \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "如何开通企业版？",
    "knowledge_base_id": "kb-001"
  }"'`}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* 错误码 */}
      <Card>
        <CardHeader>
          <CardTitle>错误码</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-4">
              <Badge variant="error">400</Badge>
              <span>请求参数错误</span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="error">401</Badge>
              <span>认证失败</span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="error">403</Badge>
              <span>权限不足</span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="error">429</Badge>
              <span>请求频率超限</span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="error">500</Badge>
              <span>服务器内部错误</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}