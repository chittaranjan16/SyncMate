import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const spaceId = searchParams.get('spaceId');

    if (!spaceId) {
      return NextResponse.json({ error: 'Space ID is required' }, { status: 400 });
    }

    const partnerEvents = await prisma.event.findMany({
      where: {
        spaceId: spaceId,
        authorId: { not: userId },
        shared: true,
      },
      include: {
        author: {
          select: {
            name: true,
            email: true,
          },
        },
      },
      orderBy: { startAt: 'asc' },
    });

    return NextResponse.json(partnerEvents);
  } catch (error) {
    console.error('Error fetching partner events:', error);
    return NextResponse.json({ error: 'An error occurred while fetching partner events.' }, { status: 500 });
  }
}
