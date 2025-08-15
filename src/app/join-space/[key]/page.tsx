// src/app/join-space/[key]/page.tsx

export const dynamic = 'force-dynamic';

import { JoinSpaceClient } from '@/components/spaces/join-space';

export default async function JoinSpacePage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  return <JoinSpaceClient inviteKey={key} />;
}
