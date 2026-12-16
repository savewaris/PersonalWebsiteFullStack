import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import MessagesClient from './MessagesClient';

export const dynamic = 'force-dynamic';

export default async function MessagesPage() {
    const messages = await safeQuery(prisma.message.findMany({
        orderBy: { createdAt: 'desc' },
    }), []);

    const serializedMessages = messages.map(m => ({
        ...m,
        createdAt: m.createdAt.toISOString(),
    }));

    return <MessagesClient initialMessages={serializedMessages} />;
}
