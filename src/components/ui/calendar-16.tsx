"use client"

import * as React from "react"
import { Clock2Icon } from "lucide-react"

import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Calendar16Props {
  startDate: Date | undefined
  onStartDateChange: (date: Date | undefined) => void
  endDate: Date | undefined
  onEndDateChange: (date: Date | undefined) => void
  startTime: string
  onStartTimeChange: (value: string) => void
  endTime: string
  onEndTimeChange: (value: string) => void
}

export default function Calendar16({
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  startTime,
  onStartTimeChange,
  endTime,
  onEndTimeChange,
}: Calendar16Props) {
  return (
    <Card className="w-fit py-4">
  <CardContent className="flex gap-6 px-4">
    <div>
      <Label className="mb-2 block">Start Date</Label>
      <Calendar
        mode="single"
        selected={startDate}
        onSelect={onStartDateChange}
        className="bg-transparent p-0"
      />
    </div>
    <div>
      <Label className="mb-2 block">End Date</Label>
      <Calendar
        mode="single"
        selected={endDate}
        onSelect={onEndDateChange}
        className="bg-transparent p-0"
      />
    </div>
  </CardContent>

  <CardFooter className="flex flex-col gap-6 border-t px-4 !pt-4">
    <div className="flex w-full flex-col gap-3">
      <Label htmlFor="time-from">Start Time</Label>
      <div className="relative flex w-full items-center gap-2">
        <Clock2Icon className="text-muted-foreground pointer-events-none absolute left-2.5 size-4 select-none" />
        <Input
          id="time-from"
          type="time"
          step="1"
          value={startTime}
          onChange={(e) => onStartTimeChange(e.target.value)}
          className="appearance-none pl-8 [&::-webkit-calendar-picker-indicator]:hidden"
        />
      </div>
    </div>

    <div className="flex w-full flex-col gap-3">
      <Label htmlFor="time-to">End Time</Label>
      <div className="relative flex w-full items-center gap-2">
        <Clock2Icon className="text-muted-foreground pointer-events-none absolute left-2.5 size-4 select-none" />
        <Input
          id="time-to"
          type="time"
          step="1"
          value={endTime}
          onChange={(e) => onEndTimeChange(e.target.value)}
          className="appearance-none pl-8 [&::-webkit-calendar-picker-indicator]:hidden"
        />
      </div>
    </div>
  </CardFooter>
</Card>
  )
}
