"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"

export default function CalendarStandalone() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);

  // Only run `new Date()` after component is mounted on the client
  React.useEffect(() => {
    setDate(new Date());
  }, []);

  if (!date) return null; // or a loading spinner

  return (
    <Calendar
      mode="single"
      defaultMonth={date}
      selected={date}
      onSelect={setDate}
    />
  )
}
