"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { CalendarApi } from "@fullcalendar/core";
import { EventContentArg } from "@fullcalendar/core";
import { DatesSetArg } from "@fullcalendar/core";

// type EventProp = {
//   id: string;
//   title: string;
//   content: string;
//   startAt: string; // ISO format from DB
//   endAt: string;
//   eventType: 'my-event' | 'partner-event';
//   authorName: string;
//   authorImage: string | null;
// };

type RawEvent = {
  title: string;
  content: string;
  startAt: string;
  endAt: string;
  eventType: "my-event" | "partner-event";
  authorName: string;
  authorImage: string | null;
};

export default function FullPageCalendar({ spaceId }: { spaceId: string }) {
  const [view, setView] = useState<
    "dayGridMonth" | "timeGridWeek" | "timeGridDay"
  >("timeGridWeek");
  type CalendarEvent = {
    title: string;
    start: string;
    end: string;
    backgroundColor: string;
    textColor: string;
    borderColor: string;
    extendedProps: {
      content: string;
      eventType: "my-event" | "partner-event";
      authorName: string;
      authorImage: string | null;
    };
  };

  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const calendarRef = useRef<FullCalendar | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`/api/events/calendar?spaceId=${spaceId}`);
        const data = await res.json();

        if (data.error) {
          console.error("Error fetching events:", data.error);
          return;
        }

        const myEventColors = [
          "#2563eb", // blue
          "#10b981", // emerald
          "#f59e0b", // amber
          "#8b5cf6", // violet
          "#14b8a6", // teal
        ];

        const partnerEventColors = [
          "#ef4444", // red
          "#ec4899", // pink
          "#7c3aed", // purple
          "#db2777", // rose
          "#1f2937", // dark gray
        ];

        const getRandomColor = (eventType: string) => {
          const colors =
            eventType === "my-event" ? myEventColors : partnerEventColors;
          const randomIndex = Math.floor(Math.random() * colors.length);
          return colors[randomIndex];
        };

        const formatted = data.events.map((event: RawEvent) => ({
          title:
            event.eventType === "my-event"
              ? event.title
              : `${event.title} (${event.authorName})`,
          start: event.startAt,
          end: event.endAt,
          backgroundColor: getRandomColor(event.eventType),
          textColor: "white",
          borderColor: event.eventType === "my-event" ? "#3b82f6" : "#ef4444",
          extendedProps: {
            content: event.content,
            eventType: event.eventType,
            authorName: event.authorName,
            authorImage: event.authorImage,
          },
        }));

        setEvents(formatted);
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, [spaceId]);

  return (
    <div className="h-screen w-full bg-background text-foreground p-4">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView={view}
        events={events}
        height="100%"
        headerToolbar={{
          left: "title todayCustom prev,next", // todayCustom appears next to title
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        customButtons={{
          todayCustom: {
            text: "Today",
            click: () => {
              calendarRef.current?.getApi().today();
            },
          },
        }}
        buttonText={{
          dayGridMonth: "Month",
          timeGridWeek: "Week",
          timeGridDay: "Day",
        }}
        editable
        eventDisplay="block"
        allDayText="Time"
        eventContent={(arg: EventContentArg) => {
          const { authorImage, authorName, eventType } =
            arg.event.extendedProps;

          // Get initials for fallback
          const getInitials = (name: string) => {
            if (name === "You") return "ME";
            return name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase()
              .slice(0, 2);
          };

          // Remove author name from title since we'll show the avatar
          const cleanTitle =
            eventType === "my-event"
              ? arg.event.title
              : arg.event.title.replace(` (${authorName})`, "");

          return (
            <div
              className="text-sm font-medium px-2 py-1 rounded flex items-center gap-2"
              style={{
                backgroundColor: arg.event.backgroundColor,
                color: arg.event.textColor,
              }}
            >
              <Avatar className="h-4 w-4 flex-shrink-0">
                <AvatarImage src={authorImage ?? undefined} alt={authorName} />
                <AvatarFallback className="text-xs bg-white/20 text-white border-0">
                  {getInitials(authorName)}
                </AvatarFallback>
              </Avatar>
              <span className="truncate">{cleanTitle}</span>
            </div>
          );
        }}
        datesSet={(info: DatesSetArg) => {
          setView(info.view.type as typeof view);
        }}
        dayHeaderContent={(arg) => {
          const date = arg.date;
          const day = date.toLocaleDateString("en-US", { weekday: "short" });
          const dd = String(date.getDate()).padStart(2, "0");
          const mm = String(date.getMonth() + 1).padStart(2, "0");
          return `${day} ${dd}/${mm}`;
        }}
      />
    </div>
  );
}
