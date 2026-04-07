'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Lightbulb, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MessageBubble } from './message-bubble'
import { ThinkingIndicator } from './thinking-indicator'
import type { Message } from '@/types/chat'

interface ChatContainerProps {
  messages: Message[]
  isThinking?: boolean
  onSend: (content: string) => void
  onRating?: (messageId: string, rating: 'up' | 'down') => void
}

const exampleQuestions = [
  '如何开通企业版？',
  'API调用有频率限制吗？',
  '支持哪些支付方式？',
]

export function ChatContainer({ messages, isThinking, onSend, onRating }: ChatContainerProps) {
  const [input, setInput] = useState('')
  const [enableThinking, setEnableThinking] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    onSend(input.trim())
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* 消息区域 */}
      <div className="flex-1 overflow-auto p-6 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="rounded-full bg-primary/10 p-4 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              有什么可以帮您？
            </h2>
            <p className="text-sm text-text-secondary mb-6">
              输入您的问题，或选择以下示例开始对话
            </p>
            <div className="flex flex-wrap gap-2 justify-center max-w-md">
              {exampleQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(q)}
                  className="px-3 py-1.5 text-sm rounded-full border border-border hover:border-primary hover:text-primary transition-colors"
                >
                  <Lightbulb className="inline h-3 w-3 mr-1" />
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            onRating={onRating ? (rating) => onRating(message.id, rating) : undefined}
          />
        ))}

        {isThinking && (
          <div className="flex gap-3">
            <div className="rounded-lg bg-card border border-border px-4 py-3">
              <ThinkingIndicator />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div className="border-t border-border p-4">
        <div className="flex items-end gap-3 max-w-4xl mx-auto">
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入您的问题..."
              rows={1}
              className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />
          </div>
          <Button
            size="lg"
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>

        {/* 思考模式开关 */}
        <div className="flex items-center justify-center mt-3">
          <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={enableThinking}
              onChange={(e) => setEnableThinking(e.target.checked)}
              className="rounded border-border text-primary focus:ring-primary"
            />
            启用深度思考模式
          </label>
        </div>
      </div>
    </div>
  )
}