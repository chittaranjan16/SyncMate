// POST /api/events/[id]/share
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { targetUserId } = body;
  const { id: eventId } = await params;

  const event = await prisma.event.findUnique({ where: { id: eventId } });

  if (!event || event.authorId !== userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  // Check both users are in same space
  const spaceUser = await prisma.spaceUser.findFirst({
    where: {
      userId: targetUserId,
      spaceId: event.spaceId,
    },
  });

  if (!spaceUser) {
    return NextResponse.json({ error: "User not in the same space" }, { status: 400 });
  }

  // Create or ignore duplicate
  await prisma.eventShare.upsert({
    where: {
      eventId_userId: {
        eventId,
        userId: targetUserId,
      },
    },
    create: {
      eventId,
      userId: targetUserId,
      spaceId: event.spaceId,
    },
    update: {},
  });

  return NextResponse.json({ success: true });
}
