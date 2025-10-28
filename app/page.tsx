"use client"

import { useState, useEffect } from "react"
import { useSession, signOut } from "next-auth/react"
import { useRouter } from "next/navigation"
import { MemoList } from "@/components/memo-list"
import { MemoEditor } from "@/components/memo-editor"
import { Plus, Search, LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"

export type Memo = {
  id: string
  title: string
  content: string
  color: string
  createdAt: string
}

export default function Home() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [memos, setMemos] = useState<Memo[]>([])
  const [selectedMemo, setSelectedMemo] = useState<Memo | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login")
    }
  }, [status, router])

  useEffect(() => {
    if (session?.user) {
      loadMemos()
    }
  }, [session])

  const loadMemos = async () => {
    try {
      const response = await fetch("/api/memos")
      if (response.ok) {
        const data = await response.json()
        setMemos(data)
      }
    } catch (error) {
      console.error("Error loading memos:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateMemo = async () => {
    try {
      const response = await fetch("/api/memos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: "새 메모",
          content: "",
          color: "bg-yellow-100",
        }),
      })

      if (response.ok) {
        const newMemo = await response.json()
        const memoWithDate = {
          ...newMemo,
          createdAt: new Date(newMemo.createdAt).toISOString()
        }
        setMemos([memoWithDate, ...memos])
        setSelectedMemo(memoWithDate)
        setIsCreating(true)
      }
    } catch (error) {
      console.error("Error creating memo:", error)
    }
  }

  const handleUpdateMemo = async (updatedMemo: Memo) => {
    try {
      const response = await fetch(`/api/memos/${updatedMemo.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: updatedMemo.title,
          content: updatedMemo.content,
          color: updatedMemo.color,
        }),
      })

      if (response.ok) {
        const updated = await response.json()
        setMemos(memos.map((m) => (m.id === updated.id ? {
          ...updated,
          createdAt: new Date(updated.createdAt).toISOString()
        } : m)))
        setSelectedMemo({
          ...updated,
          createdAt: new Date(updated.createdAt).toISOString()
        })
      }
    } catch (error) {
      console.error("Error updating memo:", error)
    }
  }

  const handleDeleteMemo = async (id: string) => {
    try {
      const response = await fetch(`/api/memos/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setMemos(memos.filter((m) => m.id !== id))
        if (selectedMemo?.id === id) {
          setSelectedMemo(null)
        }
      }
    } catch (error) {
      console.error("Error deleting memo:", error)
    }
  }

  const handleSelectMemo = (memo: Memo) => {
    setSelectedMemo(memo)
    setIsCreating(false)
  }

  const handleLogout = async () => {
    await signOut({ redirect: true, callbackUrl: "/login" })
  }

  const filteredMemos = memos.filter(
    (memo) =>
      memo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      memo.content.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (status === "loading" || isLoading) {
    return (
      <div className="flex h-screen bg-background">
        <div className="w-80 border-r border-border bg-card p-6">
          <Skeleton className="h-8 w-32 mb-4" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <Skeleton className="h-64 w-96" />
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-80 border-r border-border bg-card flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-foreground">메모</h1>
            <div className="flex gap-2">
              <Button onClick={handleCreateMemo} size="icon" className="rounded-full bg-primary hover:bg-primary/90">
                <Plus className="h-5 w-5" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {session.user?.email?.[0]?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem disabled>
                    <User className="mr-2 h-4 w-4" />
                    {session.user?.email}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    로그아웃
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="메모 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-secondary border-0"
            />
          </div>
        </div>
        <MemoList
          memos={filteredMemos}
          selectedMemo={selectedMemo}
          onSelectMemo={handleSelectMemo}
          onDeleteMemo={handleDeleteMemo}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center">
        {selectedMemo ? (
          <MemoEditor memo={selectedMemo} onUpdateMemo={handleUpdateMemo} />
        ) : (
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
              <Plus className="h-12 w-12 text-accent-foreground" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">메모를 선택하거나 새로 만들어보세요</h2>
            <p className="text-muted-foreground mb-6">왼쪽 상단의 + 버튼을 눌러 새 메모를 작성할 수 있습니다</p>
            <Button onClick={handleCreateMemo} className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />새 메모 만들기
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
