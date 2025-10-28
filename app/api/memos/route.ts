import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/get-session"
import { prisma } from "@/lib/prisma"

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "인증이 필요합니다" },
        { status: 401 }
      )
    }

    const memos = await prisma.memo.findMany({
      where: {
        userId: session.user.id
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(memos)
  } catch (error) {
    console.error("Error fetching memos:", error)
    return NextResponse.json(
      { error: "메모를 불러오는 중 오류가 발생했습니다" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "인증이 필요합니다" },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, content, color } = body

    const memo = await prisma.memo.create({
      data: {
        title: title || "새 메모",
        content: content || "",
        color: color || "bg-yellow-100",
        userId: session.user.id
      }
    })

    return NextResponse.json(memo)
  } catch (error) {
    console.error("Error creating memo:", error)
    return NextResponse.json(
      { error: "메모를 생성하는 중 오류가 발생했습니다" },
      { status: 500 }
    )
  }
}

