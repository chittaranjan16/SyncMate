// app/api/events/route.ts
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function POST(req: Request) {
  const session = await auth()

  if (!session?.user?.id) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  try {
    const formData = await req.formData()

    const title = formData.get("title") as string
    const content = formData.get("content") as string
    const spaceId = formData.get("spaceId") as string
    const startAt = formData.get("startAt") as string
    const endAt = formData.get("endAt") as string

    await prisma.event.create({
      data: {
        title,
        content,
        spaceId,
        startAt: new Date(startAt),
        endAt: new Date(endAt),
        authorId: session.user.id,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error creating event:", error)
    return NextResponse.json({ success: false, error: "Something went wrong" }, { status: 500 })
  }
}

// ✅ GET - Fetch Events for Logged-in User
export async function GET() {
  const session = await auth()

  if (!session?.user?.id) {
    return NextResponse.json({ events: [] }, { status: 401 })
  }

  try {
    const events = await prisma.event.findMany({
      where: {
        authorId: session.user.id,
        startAt: {
          gte: new Date(), // only upcoming
        },
      },
      orderBy: {
        startAt: "asc",
      },
    })

    return NextResponse.json({ events })
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json({ events: [] }, { status: 500 })
  }
}