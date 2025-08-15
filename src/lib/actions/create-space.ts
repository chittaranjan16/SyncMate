// src/lib/actions/create-space.ts
'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { randomBytes } from 'crypto';

function generateInviteKey(): string {
  return randomBytes(8).toString('base64url');
}

export async function createSpace(name: string) {
  try {
    const session = await auth();
    const user = session?.user;

    if (!user?.email) {
      console.error("⛔ User is not authenticated.");
      throw new Error("Unauthorized");
    }

    const inviteKey = generateInviteKey();

    const space = await prisma.space.create({
      data: {
        name,
        inviteKey,
        users: {
          create: {
            user: {
              connect: {
                email: user.email,
              },
            },
            role: 'creator',
          },
        },
      },
    });

    return {
      id: space.id,
      inviteKey: space.inviteKey,
    };
  } catch (error) {
    console.error("❌ Error in createSpace:", error);
    throw new Error("Failed to create space.");
  }
}
