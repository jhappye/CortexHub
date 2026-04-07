'use client'

export function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-2 text-sm text-text-muted">
      <div className="flex gap-1">
        <span className="animate-bounce" style={{ animationDelay: '0ms' }}>●</span>
        <span className="animate-bounce" style={{ animationDelay: '150ms' }}>●</span>
        <span className="animate-bounce" style={{ animationDelay: '300ms' }}>●</span>
      </div>
      <span>正在思考...</span>
    </div>
  )
}