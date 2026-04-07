'use client'

import { useState } from 'react'
import { ChatContainer } from '@/components/chat/chat-container'
import type { Message } from '@/types/chat'

// Mock 数据
const mockMessages: Message[] = [
  {
    id: 'msg-001',
    role: 'user',
    content: '如何开通企业版？',
    createdAt: '2026-04-07 10:30:00',
  },
  {
    id: 'msg-002',
    role: 'assistant',
    content: `开通企业版非常简单，请按以下步骤操作：

1. 登录控制台
2. 进入「套餐管理」页面
3. 选择「企业版」套餐
4. 完成支付即可立即开通

企业版包含以下特权：
- **无限**文档上传
- **优先**模型调用配额
- **专属**技术支持
- **高级**数据分析功能

还有其他问题吗？`,
    thinking: '用户询问如何开通企业版，这是一个常见的产品咨询问题。我需要提供清晰的步骤说明和特权介绍。',
    citations: [
      { docId: 'doc-001', docName: '产品介绍', chunkId: 'chunk-001', content: '企业版特权说明', score: 0.95 },
    ],
    createdAt: '2026-04-07 10:30:05',
  },
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [isThinking, setIsThinking] = useState(false)

  const handleSend = (content: string) => {
    // 添加用户消息
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])

    // 模拟 AI 响应
    setIsThinking(true)
    setTimeout(() => {
      const aiMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: '这是一个模拟的 AI 回答。实际项目中这里会调用后端 API 获取真实回复。',
        createdAt: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsThinking(false)
    }, 1500)
  }

  const handleRating = (messageId: string, rating: 'up' | 'down') => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, rating } : msg
      )
    )
  }

  return (
    <ChatContainer
      messages={messages}
      isThinking={isThinking}
      onSend={handleSend}
      onRating={handleRating}
    />
  )
}