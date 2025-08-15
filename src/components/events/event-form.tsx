"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createEvent } from "@/lib/actions/event-actions";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import Calendar16 from "../ui/calendar-16";
import { toast } from "sonner";

export default function EventForm({ spaceId }: { spaceId: string }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [hasMounted, setHasMounted] = useState(false);
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const [startTime, setStartTime] = useState("10:30:00");
  const [endTime, setEndTime] = useState("12:30:00");
  const router = useRouter();

  useEffect(() => {
    const today = new Date();
    setStartDate(today);
    setEndDate(today); // default both to today
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  function combineDateAndTime(
    date: Date | undefined,
    time: string
  ): Date | null {
    if (!date || !time) return null;
    const [h, m, s] = time.split(":").map(Number);
    const full = new Date(date);
    full.setHours(h, m, s || 0, 0);
    return full;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const startAt = combineDateAndTime(startDate, startTime);
    const endAt = combineDateAndTime(endDate, endTime);

    if (!startAt || !endAt) {
      alert("Please select valid start and end date & time.");
      return;
    }

    if (endAt < startAt) {
      alert("End time must be after start time.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("spaceId", spaceId);
    formData.append("startAt", startAt.toISOString());
    formData.append("endAt", endAt.toISOString());

    const res = await createEvent(formData);

    if (res?.success) {
      router.refresh();
      router.push("/events");
      toast.success("Event created successfully");
    } else {
      toast.error("Failed to create event");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
    >
      {/* Left side: Calendar */}
      <Calendar16
        startDate={startDate}
        onStartDateChange={setStartDate}
        endDate={endDate}
        onEndDateChange={setEndDate}
        startTime={startTime}
        onStartTimeChange={setStartTime}
        endTime={endTime}
        onEndTimeChange={setEndTime}
      />

      {/* Right side: Fields */}
      <div className="flex flex-col gap-8">
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="Event Title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="What's this event about?"
          />
        </div>

        {startDate && endDate && (
          <p className="text-sm text-muted-foreground">
            From: {format(startDate, "PP")} at {startTime}
            <br />
            To: {format(endDate, "PP")} at {endTime}
          </p>
        )}

        <Button type="submit">Create Event</Button>
      </div>
    </form>
  );
}
