import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import LanguagesClient from './LanguagesClient';

export default async function LanguagesPage() {
    const languages = await safeQuery(prisma.language.findMany({
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    }), []);

    return <LanguagesClient initialLanguages={languages} />;
}
