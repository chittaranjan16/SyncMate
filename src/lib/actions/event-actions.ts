// app/lib/actions/event-actions.ts
"use server"

import { auth } from "../auth"
import { prisma } from "../prisma"

export async function createEvent(formData: FormData) {
  const session = await auth()

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" }
  }

  try {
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

    return { success: true }
  } catch (error) {
    console.error("Error creating event:", error)
    return { success: false, error: "Database error" }
  }
}


export async function toggleShare(eventId: string, shared: boolean) {
  const session = await auth()

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" }
  }

  try {
    const event = await prisma.event.findUnique({ where: { id: eventId } })

    if (!event || event.authorId !== session.user.id) {
      return { success: false, error: "Forbidden or Not Found" }
    }

    await prisma.event.update({
      where: { id: eventId },
      data: { shared },
    })

    return { success: true }
  } catch (error) {
    console.error("Error toggling share:", error)
    return { success: false, error: "Database error" }
  }
}


export async function deleteEvent(eventId: string) {
  const session = await auth()

  if (!session?.user?.id) {
    return { success: false, error: "Unauthorized" }
  }

  try {
    const event = await prisma.event.findUnique({ where: { id: eventId } })

    if (!event || event.authorId !== session.user.id) {
      return { success: false, error: "Forbidden or Not Found" }
    }

    await prisma.event.delete({ where: { id: eventId } })

    return { success: true }
  } catch (error) {
    console.error("Error deleting event:", error)
    return { success: false, error: "Database error" }
  }
}
