import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { format } from "date-fns";
import React from "react";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { EventActions } from "./event-actions";
import { ShareSwitch } from "./share-switch";

export async function EventsList({ spaceId }: { spaceId: string }) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return <p className="p-4 text-red-500">Unauthorized</p>;
  }

  const now = new Date();
  const startOfDay = new Date(now.setHours(0, 0, 0, 0));
  const endOfDay = new Date(now.setHours(23, 59, 59, 999));

  const events = await prisma.event.findMany({
    where: {
      authorId: userId,
      spaceId,
      startAt: { lte: endOfDay },
      endAt: { gte: startOfDay },
    },
    orderBy: {
      startAt: "asc",
    },
  });

  const partnerEvents = await prisma.event.findMany({
    where: {
      spaceId,
      authorId: { not: userId },
      shared: true,
      startAt: { lte: endOfDay },
      endAt: { gte: startOfDay },
    },
    orderBy: { startAt: "asc" },
  });

  return (
    <div className="flex justify-between">
      <div className="w-full min-h-screen m-4 border border-accent-foreground rounded-lg">
        <h2 className="inline-flex justify-center w-full text-2xl font-semibold my-4">
          My Events
        </h2>
        <div className="m-4 flex flex-col gap-4">
          {events.length === 0 ? (
            <p className="text-muted-foreground">No events today.</p>
          ) : (
            events.map((event) => (
              <Card key={event.id} className="w-full">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.content}</CardDescription>
                </CardHeader>

                <CardFooter className="flex flex-col gap-2">
                  <CardDescription className="w-full">
                    {format(event.startAt, "PP p")} –{" "}
                    {event.endAt ? format(event.endAt, "PP p") : "TBD"}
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

      {/* Placeholder partner events */}
      <div className="w-full min-h-screen m-4 border border-accent-foreground rounded-lg">
        <h2 className="inline-flex justify-center w-full text-2xl font-semibold my-4">
          Partner&apos;s Events
        </h2>
        <div className="m-4 flex flex-col gap-4">
          {partnerEvents.length === 0 ? (
            <p className="text-muted-foreground">
              No shared partner events today.
            </p>
          ) : (
            partnerEvents.map((event) => (
              <Card key={event.id} className="w-full">
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>{event.content}</CardDescription>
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
      </div>
    </div>
  );
}
