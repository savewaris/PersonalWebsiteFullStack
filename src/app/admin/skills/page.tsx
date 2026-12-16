import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import SkillsClient from './SkillsClient';

export default async function SkillsPage() {
    const skills = await safeQuery(prisma.skill.findMany({
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    }), []);

    return <SkillsClient initialSkills={skills} />;
}
