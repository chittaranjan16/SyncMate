'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function getUserSpaces() {
  const session = await auth();
  const email = session?.user?.email;

  if (!email) return [];

  const spaces = await prisma.space.findMany({
    where: {
      users: {
        some: {
          user: {
            email,
          },
        },
      },
    },
    include: {
      users: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true,
            },
          },
        },
      },
    },
  });

  return spaces;
}
