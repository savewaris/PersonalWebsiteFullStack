import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import HobbiesClient from './HobbiesClient';

export default async function HobbiesPage() {
    const hobbies = await safeQuery(prisma.hobby.findMany({
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    }), []);

    return <HobbiesClient initialHobbies={hobbies} />;
}
