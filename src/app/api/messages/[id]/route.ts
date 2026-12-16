import { prisma } from '@/lib/prisma';
import { apiSuccess, apiError, parseJsonBody, requireAuthSession, revalidatePortfolioData, handleDbError } from '@/lib/api-utils';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuthSession();
  if (authError) return authError;

  const { id } = await params;
  const { data, error } = await parseJsonBody<{ read?: boolean }>(request);

  if (error || data?.read === undefined) {
    return apiError('The read status is required', 400);
  }

  try {
    const message = await prisma.message.update({
      where: { id },
      data: { read: Boolean(data.read) },
    });
    revalidatePortfolioData();
    return apiSuccess(message);
  } catch (err: any) {
    return handleDbError('Failed to update message status', err);
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const authError = await requireAuthSession();
  if (authError) return authError;

  const { id } = await params;
  try {
    await prisma.message.delete({ where: { id } });
    revalidatePortfolioData();
    return apiSuccess({ message: 'Message deleted successfully' });
  } catch (err: any) {
    return handleDbError('Failed to delete message', err);
  }
}
