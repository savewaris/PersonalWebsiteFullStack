import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import InterestsClient from './InterestsClient';

export default async function InterestsPage() {
  const interests = await safeQuery(prisma.interest.findMany({
    orderBy: [{ order: 'asc' }, 
      { category: 'asc' },
      { createdAt: 'asc' },
    ],
  }), []);

  return <InterestsClient initialInterests={interests} />;
}
