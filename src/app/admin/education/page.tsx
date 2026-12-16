import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import EducationClient from './EducationClient';

export default async function EducationPage() {
    const education = await safeQuery(prisma.education.findMany({
        orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
    }), []);

    // Fix connection with dates issue by converting to strings
    const serializedEducation = education.map(e => ({
        ...e,
        startDate: e.startDate.toISOString(),
        endDate: e.endDate ? e.endDate.toISOString() : null,
    }));

    return <EducationClient initialEducation={serializedEducation} />;
}
