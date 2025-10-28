"use client"

import type { Memo } from "@/app/page"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MemoListProps {
  memos: Memo[]
  selectedMemo: Memo | null
  onSelectMemo: (memo: Memo) => void
  onDeleteMemo: (id: string) => void
}

export function MemoList({ memos, selectedMemo, onSelectMemo, onDeleteMemo }: MemoListProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (days === 0) return "오늘"
    if (days === 1) return "어제"
    if (days < 7) return `${days}일 전`
    return date.toLocaleDateString("ko-KR", { month: "short", day: "numeric" })
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-2">
      {memos.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p>메모가 없습니다</p>
        </div>
      ) : (
        memos.map((memo) => (
          <div
            key={memo.id}
            onClick={() => onSelectMemo(memo)}
            className={cn(
              "group relative p-4 rounded-xl cursor-pointer transition-all hover:shadow-md",
              memo.color,
              selectedMemo?.id === memo.id && "ring-2 ring-primary shadow-md",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground mb-1 truncate">{memo.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{memo.content || "내용 없음"}</p>
                <span className="text-xs text-muted-foreground">{formatDate(memo.createdAt)}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteMemo(memo.id)
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
