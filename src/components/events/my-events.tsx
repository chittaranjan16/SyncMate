"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { format, isToday } from "date-fns";

interface Event {
  id: string;
  title: string;
  content: string;
  startAt: Date;
  endAt: Date | null;
}

interface RawEvent {
  id: string;
  title: string;
  content: string;
  startAt: string; // from API as ISO string
  endAt: string | null;
}

export default function MyEvents({ spaceId }: { spaceId: string }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch(
          `/api/events/my-events?spaceId=${spaceId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch events");
        }
        const data = await response.json();
        setEvents(
          (data as RawEvent[]).map((event) => ({
            ...event,
            startAt: new Date(event.startAt),
            endAt: event.endAt ? new Date(event.endAt) : null,
          }))
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, [spaceId]);

  if (loading) {
    return (
      <div className="m-4">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-4">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  // Filter events to show only today's events
  const todayEvents = events.filter(event => isToday(event.startAt));

  return (
    <div className="m-4">
      {/* <Card className="w-full">
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardFooter className="flex-col gap-2">
          <CardDescription className="w-full">Time</CardDescription>
        </CardFooter>
      </Card> */}
      {todayEvents.length === 0 ? (
        <p className="text-muted-foreground">No events for today.</p>
      ) : (
        todayEvents.map((event) => (
          <Card key={event.id} className="w-full mb-4">
            <CardHeader>
              <CardTitle>{event.title}</CardTitle>
              <CardDescription>{event.content}</CardDescription>
            </CardHeader>

            <CardFooter className="flex flex-col gap-2">
              <CardDescription className="w-full">
                {format(event.startAt, "PP p")} –{" "}
                {event.endAt ? format(event.endAt, "PP p") : "TBD"}
              </CardDescription>
            </CardFooter>
          </Card>
        ))
      )}
    </div>
  );
}
