import { prisma } from '@/lib/prisma';
import { safeQuery } from '@/lib/safe-query';
import CertificationsClient from './CertificationsClient';

export default async function CertificationsPage() {
  const certifications = await safeQuery(prisma.certification.findMany({
    orderBy: [
      { order: 'asc' },
      { issueDate: 'desc' },
      { id: 'asc' }, // stable tie-break so equal rows don't shuffle between loads
    ],
  }), []);

  const serializedCertifications = certifications.map((c) => ({
    ...c,
    issueDate: c.issueDate.toISOString(),
    expiryDate: c.expiryDate ? c.expiryDate.toISOString() : null,
  }));

  return <CertificationsClient initialCertifications={serializedCertifications} />;
}
