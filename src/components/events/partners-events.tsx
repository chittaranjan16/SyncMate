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

interface PartnerEvent {
  id: string;
  title: string;
  content: string;
  startAt: Date;
  endAt: Date | null;
  author: {
    name: string | null;
    email: string | null;
  };
}

interface RawPartnerEvent {
  id: string;
  title: string;
  content: string;
  startAt: string;
  endAt: string | null;
  author: {
    name: string | null;
    email: string | null;
  };
}

export default function PartnersEvents({ spaceId }: { spaceId: string }) {
  const [partnerEvents, setPartnerEvents] = useState<PartnerEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch(
          `/api/events/partners-events?spaceId=${spaceId}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch partner events");
        }
        const data = await response.json();
        setPartnerEvents(
          (data as RawPartnerEvent[]).map((event) => ({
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

  // Filter partner events to show only today's events
  const todayPartnerEvents = partnerEvents.filter(event => isToday(event.startAt));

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
      {todayPartnerEvents.length === 0 ? (
        <p className="text-muted-foreground">No partner events for today.</p>
      ) : (
        todayPartnerEvents.map((event) => (
          <Card key={event.id} className="w-full mb-4">
            <CardHeader>
              <CardTitle>{event.title}</CardTitle>
              <CardDescription>{event.content}</CardDescription>
              <CardDescription className="text-xs text-muted-foreground">
                Created by: {event.author.name || event.author.email}
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex-col gap-2">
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
