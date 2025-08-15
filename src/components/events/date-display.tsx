"use client";

import { useDate } from "@/contexts/date-context";
import { format } from "date-fns";

export function DateDisplay() {
  const { selectedDate } = useDate();
  const today = new Date();

  return (
    <div className="flex flex-col space-y-1">
      <div className="text-sm text-muted-foreground">
        Today&apos;s Date: {format(today, "MMMM d, yyyy")}
      </div>
      <div className="text-lg font-semibold">
        Date Selected: {format(selectedDate, "MMMM d, yyyy")}
      </div>
    </div>
  );
}
