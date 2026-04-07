'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ChevronRight, ChevronDown, GitBranch } from 'lucide-react'
import type { IntentNode } from '@/types/api'

interface IntentTreeProps {
  nodes: IntentNode[]
  onSelect: (node: IntentNode) => void
  selectedId?: string
}

export function IntentTree({ nodes, onSelect, selectedId }: IntentTreeProps) {
  return (
    <div className="space-y-1">
      {nodes.map((node) => (
        <IntentNodeItem
          key={node.id}
          node={node}
          onSelect={onSelect}
          selectedId={selectedId}
          level={0}
        />
      ))}
    </div>
  )
}

function IntentNodeItem({
  node,
  onSelect,
  selectedId,
  level,
}: {
  node: IntentNode
  onSelect: (node: IntentNode) => void
  selectedId?: string
  level: number
}) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = node.children && node.children.length > 0

  return (
    <div>
      <div
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors',
          selectedId === node.id ? 'bg-primary/10 text-primary' : 'hover:bg-primary/5'
        )}
        style={{ paddingLeft: `${level * 20 + 12}px` }}
        onClick={() => onSelect(node)}
      >
        {hasChildren ? (
          <button onClick={(e) => { e.stopPropagation(); setExpanded(!expanded); }}>
            {expanded ? (
              <ChevronDown className="h-4 w-4 text-text-muted" />
            ) : (
              <ChevronRight className="h-4 w-4 text-text-muted" />
            )}
          </button>
        ) : (
          <span className="w-4" />
        )}
        <GitBranch className="h-4 w-4" />
        <span className="flex-1 text-sm">{node.name}</span>
        <span className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary">
          {node.type === 'domain' ? '领域' : node.type === 'category' ? '类目' : '话题'}
        </span>
      </div>
      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <IntentNodeItem
              key={child.id}
              node={child}
              onSelect={onSelect}
              selectedId={selectedId}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}