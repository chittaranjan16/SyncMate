"use client"

import { Trash2 } from "lucide-react"
import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "../ui/button"
import { deleteEvent } from "@/lib/actions/event-actions"

export function EventActions({ eventId }: { eventId: string }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleDelete = () => {
    const confirmed = confirm("Are you sure you want to delete this event?")
    if (!confirmed) return

    startTransition(async () => {
      const result = await deleteEvent(eventId)
      if (result.success) {
        router.refresh()
      } else {
        alert(result.error)
      }
    })
  }

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={handleDelete}
      disabled={isPending}
    >
      <Trash2 className="w-4 h-4 mr-1" />
      {isPending ? "Deleting..." : "Delete"}
    </Button>
  )
}
