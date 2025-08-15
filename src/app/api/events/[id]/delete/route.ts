// DELETE /api/events/[id]/delete
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: eventId } = await params;

  // Ensure user is the author before deleting
  const event = await prisma.event.findUnique({ where: { id: eventId } });

  if (!event || event.authorId !== userId) {
    return NextResponse.json({ error: "Forbidden or Not Found" }, { status: 403 });
  }

  await prisma.event.delete({ where: { id: eventId } });

  return NextResponse.json({ success: true });
}
