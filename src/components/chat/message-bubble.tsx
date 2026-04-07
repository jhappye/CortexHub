'use client'

import { cn } from '@/lib/utils'
import { ThumbsUp, ThumbsDown, Copy, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import type { Message } from '@/types/chat'

interface MessageBubbleProps {
  message: Message
  onRating?: (rating: 'up' | 'down') => void
}

export function MessageBubble({ message, onRating }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div className={cn('flex gap-3', isUser && 'flex-row-reverse')}>
      <div
        className={cn(
          'max-w-[70%] rounded-lg px-4 py-3',
          isUser ? 'bg-primary text-white' : 'bg-card border border-border'
        )}
      >
        {/* 思考过程 */}
        {message.thinking && !isUser && (
          <details className="mb-2">
            <summary className="text-xs cursor-pointer text-text-muted hover:text-text-secondary">
              查看思考过程
            </summary>
            <pre className="mt-2 whitespace-pre-wrap text-xs text-text-secondary bg-secondary-100 p-2 rounded">
              {message.thinking}
            </pre>
          </details>
        )}

        {/* 消息内容 */}
        <div className="text-sm whitespace-pre-wrap">{message.content}</div>

        {/* 引用来源 */}
        {message.citations && message.citations.length > 0 && !isUser && (
          <div className="mt-3 pt-3 border-t border-border">
            <div className="text-xs text-text-muted mb-2">引用来源</div>
            {message.citations.map((citation, idx) => (
              <Badge key={idx} variant="secondary" className="mr-1 text-xs">
                {citation.docName}
              </Badge>
            ))}
          </div>
        )}

        {/* 底部操作 */}
        {!isUser && (
          <div className="mt-3 flex items-center gap-2 pt-2 border-t border-border/50">
            <span className="text-xs text-text-muted">
              <Clock className="inline h-3 w-3 mr-1" />
              {formatDate(message.createdAt)}
            </span>
            <div className="flex-1" />
            {onRating && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onRating('up')}
                  className={cn(
                    'p-1 rounded hover:bg-success/10',
                    message.rating === 'up' && 'text-success'
                  )}
                >
                  <ThumbsUp className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onRating('down')}
                  className={cn(
                    'p-1 rounded hover:bg-error/10',
                    message.rating === 'down' && 'text-error'
                  )}
                >
                  <ThumbsDown className="h-4 w-4" />
                </button>
              </div>
            )}
            <button className="p-1 rounded hover:bg-primary/10">
              <Copy className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}