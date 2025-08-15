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

    // Fetch current user's info
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        email: true,
        image: true,
      },
    });

    // Fetch user's own events in this space
    const myEvents = await prisma.event.findMany({
      where: {
        authorId: userId,
        spaceId: spaceId,
      },
      orderBy: {
        startAt: 'asc',
      },
    });

    // Fetch partner's shared events in this space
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
            image: true,
          },
        },
      },
      orderBy: { startAt: 'asc' },
    });

    // Combine and format events for the calendar
    const allEvents = [
      ...myEvents.map(event => ({
        ...event,
        eventType: 'my-event',
        authorName: 'You',
        authorImage: currentUser?.image || null
      })),
      ...partnerEvents.map(event => ({
        ...event,
        eventType: 'partner-event',
        authorName: event.author.name || event.author.email || 'Unknown',
        authorImage: event.author.image || null
      }))
    ];

    return NextResponse.json({ events: allEvents });
  } catch (error) {
    console.error('Error fetching calendar events:', error);
    return NextResponse.json({ error: 'An error occurred while fetching events.' }, { status: 500 });
  }
}
