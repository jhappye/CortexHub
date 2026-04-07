// 消息类型
export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  citations?: Citation[]
  thinking?: string
  rating?: 'up' | 'down'
  createdAt: string
}

// 引用来源
export interface Citation {
  docId: string
  docName: string
  chunkId: string
  content: string
  score: number
}

// 会话
export interface ChatSession {
  id: string
  title: string
  knowledgeBaseId?: string
  lastMessageAt: string
  messageCount: number
}

// 问答请求
export interface ChatRequest {
  message: string
  sessionId?: string
  knowledgeBaseId?: string
  enableThinking?: boolean
}

// 问答响应
export interface ChatResponse {
  sessionId: string
  messageId: string
  content: string
  thinking?: string
  citations?: Citation[]
}
