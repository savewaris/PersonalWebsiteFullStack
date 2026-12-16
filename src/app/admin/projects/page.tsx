import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import ProjectsClient from './ProjectsClient';

export default async function ProjectsPage() {
    const projects = await safeQuery(prisma.project.findMany({
        orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    }), []);

    return <ProjectsClient initialProjects={projects} />;
}
