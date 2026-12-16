import { prisma } from '@/lib/prisma';
import { apiSuccess, apiError, parseJsonBody, requireAuthSession, revalidatePortfolioData, handleDbError } from '@/lib/api-utils';

export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: [{ order: 'asc' }, { startDate: 'desc' }],
    });
    return apiSuccess(experiences);
  } catch (error: any) {
    return apiError('Failed to fetch experiences', 500, error?.message);
  }
}

export async function POST(request: Request) {
  const authError = await requireAuthSession();
  if (authError) return authError;

  const { data, error } = await parseJsonBody<{
    role?: string;
    company?: string;
    location?: string;
    employmentType?: string;
    locationType?: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    isVisible?: boolean;
    isFeatured?: boolean;
  }>(request);

  if (error || !data?.role || !data?.company || !data?.description || !data?.startDate) {
    return apiError('Role, company, description, and startDate are required', 400);
  }

  try {
    const exp = await prisma.experience.create({
      data: {
        role: data.role.trim(),
        company: data.company.trim(),
        location: data.location?.trim() || null,
        employmentType: data.employmentType?.trim() || 'Full-time',
        locationType: data.locationType?.trim() || 'On-site',
        description: data.description.trim(),
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : null,
        isVisible: data.isVisible ?? true,
        isFeatured: data.isFeatured ?? false,
      },
    });
    revalidatePortfolioData();
    return apiSuccess(exp, 201);
  } catch (err: any) {
    return handleDbError('Failed to create experience', err);
  }
}
