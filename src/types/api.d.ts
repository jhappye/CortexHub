// 通用 API 响应
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

// 分页响应
export interface PaginatedResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 租户
export interface Tenant {
  id: string
  name: string
  code: string
  status: 'active' | 'inactive'
  createdAt: string
}

// 用户
export interface User {
  id: string
  username: string
  email: string
  phone?: string
  role: 'super_admin' | 'tenant_admin' | 'operator' | 'user' | 'api_user'
  tenantId: string
  status: 'active' | 'inactive'
  createdAt: string
}

// 知识库
export interface KnowledgeBase {
  id: string
  name: string
  description?: string
  status: 'active' | 'inactive' | 'syncing'
  documentCount: number
  chunkCount: number
  createdAt: string
  updatedAt: string
}

// 数据集
export interface Dataset {
  id: string
  knowledgeBaseId: string
  name: string
  description?: string
  status: 'active' | 'inactive'
  chunkCount: number
  createdAt: string
}

// 意图节点
export interface IntentNode {
  id: string
  name: string
  type: 'domain' | 'category' | 'topic'
  parentId?: string
  children?: IntentNode[]
  confidenceThreshold?: number
  guidanceText?: string
}

// Pipeline 任务
export interface PipelineTask {
  id: string
  name: string
  status: 'pending' | 'running' | 'success' | 'failed'
  progress: number
  startedAt?: string
  completedAt?: string
  errorMessage?: string
}

// 模型配置
export interface ModelConfig {
  id: string
  name: string
  provider: 'openai' | 'dashscope' | 'siliconflow' | 'ollama' | 'vllm'
  modelName: string
  apiKey?: string
  baseUrl?: string
  status: 'active' | 'inactive'
  priority: number
}

// 链路追踪
export interface Trace {
  id: string
  conversationId: string
  userId: string
  intent?: string
  rewrite?: string
  retrieval?: {
    query: string
    docs: number
    time: number
  }
  generation?: {
    model: string
    tokens: number
    time: number
  }
  createdAt: string
}
