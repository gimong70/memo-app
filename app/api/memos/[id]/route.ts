import { NextRequest, NextResponse } from "next/server"
import { getSession } from "@/lib/get-session"
import { prisma } from "@/lib/prisma"

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const memo = await prisma.memo.findUnique({
      where: { id: params.id }
    })

    if (!memo) {
      return NextResponse.json(
        { error: "메모를 찾을 수 없습니다" },
        { status: 404 }
      )
    }

    if (memo.userId !== session.user.id) {
      return NextResponse.json(
        { error: "권한이 없습니다" },
        { status: 403 }
      )
    }

    const updatedMemo = await prisma.memo.update({
      where: { id: params.id },
      data: {
        title,
        content,
        color,
      }
    })

    return NextResponse.json(updatedMemo)
  } catch (error) {
    console.error("Error updating memo:", error)
    return NextResponse.json(
      { error: "메모를 업데이트하는 중 오류가 발생했습니다" },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "인증이 필요합니다" },
        { status: 401 }
      )
    }

    const memo = await prisma.memo.findUnique({
      where: { id: params.id }
    })

    if (!memo) {
      return NextResponse.json(
        { error: "메모를 찾을 수 없습니다" },
        { status: 404 }
      )
    }

    if (memo.userId !== session.user.id) {
      return NextResponse.json(
        { error: "권한이 없습니다" },
        { status: 403 }
      )
    }

    await prisma.memo.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: "메모가 삭제되었습니다" })
  } catch (error) {
    console.error("Error deleting memo:", error)
    return NextResponse.json(
      { error: "메모를 삭제하는 중 오류가 발생했습니다" },
      { status: 500 }
    )
  }
}

