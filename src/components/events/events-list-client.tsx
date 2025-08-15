"use client";

import { useDate } from "@/contexts/date-context";
import { format } from "date-fns";
import React, { useEffect, useState } from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { EventActions } from "./event-actions";
import { ShareSwitch } from "./share-switch";

interface Event {
  id: string;
  title: string;
  content: string;
  startAt: Date;
  endAt: Date | null;
  shared: boolean;
  authorId: string;
  eventType: 'my-event' | 'partner-event';
  authorName: string;
}

interface EventsListClientProps {
  spaceId: string;
  // userId: string;
}

export function EventsListClient({ spaceId }: EventsListClientProps) {
  const { selectedDate } = useDate();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`/api/events/calendar?spaceId=${spaceId}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch events');
        }
        
        const data = await response.json();
        
        // Filter events for the selected date
        const filteredEvents = data.events.filter((event: Event) => {
          const eventDate = new Date(event.startAt);
          const selectedDateOnly = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
          const eventDateOnly = new Date(eventDate.getFullYear(), eventDate.getMonth(), eventDate.getDate());
          
          return eventDateOnly.getTime() === selectedDateOnly.getTime();
        });
        
        setEvents(filteredEvents);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [spaceId, selectedDate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-muted-foreground">Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center p-8">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  const myEvents = events.filter(event => event.eventType === 'my-event');
  const partnerEvents = events.filter(event => event.eventType === 'partner-event');

  return (
    <div className="flex justify-between">
      <div className="w-full min-h-screen m-4 border border-accent-foreground rounded-lg">
        <h2 className="inline-flex justify-center w-full text-2xl font-semibold my-4">
          My Events - {format(selectedDate, "PP")}
        </h2>
        <div className="m-4 flex flex-col gap-4">
          {myEvents.length === 0 ? (
            <p className="text-muted-foreground">No events on {format(selectedDate, "PP")}.</p>
          ) : (
            myEvents.map((event) => (
              <Card key={event.id} className="w-full">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.content}</CardDescription>
                </CardHeader>

                <CardFooter className="flex flex-col gap-2">
                  <CardDescription className="w-full">
                    {format(new Date(event.startAt), "PP p")} –{" "}
                    {event.endAt ? format(new Date(event.endAt), "PP p") : "TBD"}
                  </CardDescription>
                  <div className="flex justify-between w-full items-center">
                    <ShareSwitch eventId={event.id} shared={event.shared} />
                    <EventActions eventId={event.id} />
                  </div>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </div>

      <div className="w-full min-h-screen m-4 border border-accent-foreground rounded-lg">
        <h2 className="inline-flex justify-center w-full text-2xl font-semibold my-4">
          Partner&apos;s Events - {format(selectedDate, "PP")}
        </h2>
        <div className="m-4 flex flex-col gap-4">
          {partnerEvents.length === 0 ? (
            <p className="text-muted-foreground">
              No shared partner events on {format(selectedDate, "PP")}.
            </p>
          ) : (
            partnerEvents.map((event) => (
              <Card key={event.id} className="w-full">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.content}</CardDescription>
                  <CardDescription className="text-sm text-muted-foreground">
                    by {event.authorName}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex-col gap-2">
                  <CardDescription className="w-full">
                    {format(new Date(event.startAt), "PP p")} –{" "}
                    {event.endAt ? format(new Date(event.endAt), "PP p") : "TBD"}
                  </CardDescription>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
