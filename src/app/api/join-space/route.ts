// src/app/api/join-space/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const { key } = await req.json();
  const currentUser = await auth();

  if (!currentUser?.user?.id) return NextResponse.json({ status: "unauthorized" }, { status: 401 });

  const space = await prisma.space.findUnique({
    where: { inviteKey: key },
    include: { users: true },
  });

  if (!space) return NextResponse.json({ status: "notfound" }, { status: 404 });
  if (space.users.length >= 2) return NextResponse.json({ status: "full" }, { status: 400 });

  try {
    await prisma.spaceUser.create({ data: { spaceId: space.id, userId: currentUser.user.id } });
    return NextResponse.json({ status: "success", spaceName: space.name });
  } catch {
    return NextResponse.json({ status: "error" }, { status: 500 });
  }
}
