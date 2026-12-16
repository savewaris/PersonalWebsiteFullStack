import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import ExperienceClient from './ExperienceClient';

export default async function ExperiencePage() {
    const experience = await safeQuery(prisma.experience.findMany({
        orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
    }), []);

    return <ExperienceClient initialExperience={experience.map(e => ({
        ...e,
        startDate: e.startDate.toISOString(),
        endDate: e.endDate ? e.endDate.toISOString() : null,
    }))} />;
}
