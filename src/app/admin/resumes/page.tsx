import { safeQuery } from '@/lib/safe-query';
import { getAllResumes } from '@/lib/data/resumes';
import ResumesClient from './ResumesClient';

export default async function ResumesPage() {
  const resumes = await safeQuery(getAllResumes(), []);
  const serializedResumes = resumes.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
  }));

  return <ResumesClient initialResumes={serializedResumes} />;
}
