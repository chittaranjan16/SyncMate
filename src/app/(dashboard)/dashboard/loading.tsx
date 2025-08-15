// src/app/(dashboard)/dashboard/loading.tsx

import LoadingCircleSpinner from "@/components/ui/loading-circle-spinner";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen w-full gap-4">
      <LoadingCircleSpinner />
      <p className="text-sm text-muted-foreground">Loading dashboard...</p>
    </div>
  )
}
