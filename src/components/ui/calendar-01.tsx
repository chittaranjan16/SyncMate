"use client"

import * as React from "react"
import { Calendar } from "@/components/ui/calendar"
import { useDate } from "@/contexts/date-context"

export default function Calendar01() {
  const { selectedDate, setSelectedDate } = useDate();

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
    }
  };

  return (
    <Calendar
      mode="single"
      defaultMonth={selectedDate}
      selected={selectedDate}
      onSelect={handleDateSelect}
    />
  )
}
