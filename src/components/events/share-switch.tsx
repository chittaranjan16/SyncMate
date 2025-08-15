"use client"

import { Switch } from "@/components/ui/switch"
import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { toggleShare } from "@/lib/actions/event-actions"
import { toast } from "sonner"

export function ShareSwitch({
  eventId,
  shared,
}: {
  eventId: string
  shared: boolean
}) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const onChange = (checked: boolean) => {
    startTransition(async () => {
      const result = await toggleShare(eventId, checked)
      if (result.success) {
        toast.success(checked ? "Event shared successfully" : "Event rolled back to private")
        router.refresh()
      } else {
        alert(result.error)
      }
    })
  }

  return (
    <div className="flex items-center gap-2">
      <Switch
        checked={shared}
        onCheckedChange={onChange}
        disabled={isPending}
      />
      <span className="text-sm">{shared ? "Shared" : "Private"}</span>
    </div>
  )
}
