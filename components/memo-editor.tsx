"use client"

import { useState, useEffect } from "react"
import type { Memo } from "@/app/page"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Palette } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface MemoEditorProps {
  memo: Memo
  onUpdateMemo: (memo: Memo) => void
}

const colors = [
  { name: "노란색", value: "bg-yellow-100" },
  { name: "분홍색", value: "bg-pink-100" },
  { name: "보라색", value: "bg-purple-100" },
  { name: "파란색", value: "bg-blue-100" },
  { name: "초록색", value: "bg-green-100" },
  { name: "주황색", value: "bg-orange-100" },
]

export function MemoEditor({ memo, onUpdateMemo }: MemoEditorProps) {
  const [title, setTitle] = useState(memo.title)
  const [content, setContent] = useState(memo.content)
  const [color, setColor] = useState(memo.color)

  useEffect(() => {
    setTitle(memo.title)
    setContent(memo.content)
    setColor(memo.color)
  }, [memo])

  const handleUpdate = () => {
    onUpdateMemo({
      ...memo,
      title,
      content,
      color,
    })
  }

  const handleColorChange = (newColor: string) => {
    setColor(newColor)
    onUpdateMemo({
      ...memo,
      title,
      content,
      color: newColor,
    })
  }

  return (
    <div className="w-full max-w-3xl p-8">
      <div className={`rounded-2xl shadow-lg p-8 ${color} transition-colors`}>
        <div className="flex items-center justify-between mb-6">
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleUpdate}
            placeholder="제목을 입력하세요"
            className="text-2xl font-bold border-0 bg-transparent focus-visible:ring-0 px-0 placeholder:text-muted-foreground/50"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="hover:bg-background/50">
                <Palette className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {colors.map((c) => (
                <DropdownMenuItem key={c.value} onClick={() => handleColorChange(c.value)} className="cursor-pointer">
                  <div className={`w-6 h-6 rounded-full ${c.value} mr-2 border border-border`} />
                  {c.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onBlur={handleUpdate}
          placeholder="메모 내용을 입력하세요..."
          className="min-h-[400px] border-0 bg-transparent focus-visible:ring-0 resize-none text-base leading-relaxed px-0 placeholder:text-muted-foreground/50"
        />
      </div>
    </div>
  )
}
