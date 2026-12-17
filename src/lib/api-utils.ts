import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { ensureHttps } from './url-utils';
import { verifySessionToken } from './session';

export { ensureHttps };

export function apiSuccess<T>(data: T, status = 200, headers?: HeadersInit) {
  return NextResponse.json(data, { status, headers });
}

export function apiError(message: string, status = 500, details?: unknown) {
  return NextResponse.json(
    {
      error: message,
      ...(details ? { details } : {}),
    },
    { status }
  );
}

/** Maps Prisma failures to HTTP codes: P2025 -> 404, invalid values (NaN, Invalid Date) -> 400, else 500. */
export function handleDbError(message: string, err: unknown) {
  const e = err as { code?: string; name?: string; message?: string } | null;
  if (e?.code === 'P2025') return apiError('Record not found', 404);
  if (e?.name === 'PrismaClientValidationError') return apiError('Invalid field value in request', 400);
  return apiError(message, 500, e?.message);
}

export function revalidatePortfolioData() {
  try {
    revalidatePath('/', 'page');
    revalidatePath('/admin', 'layout');
  } catch (err) {
    console.error('Revalidation error:', err);
  }
}

export async function isAuthSessionValid(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');
  return verifySessionToken(session?.value);
}

export async function requireAuthSession() {
  const isValid = await isAuthSessionValid();
  if (!isValid) {
    return apiError('Unauthorized: Admin session required', 401);
  }
  return null;
}

export async function parseJsonBody<T>(req: Request): Promise<{ data: T | null; error: string | null }> {
  try {
    const data = (await req.json()) as T;
    return { data, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid JSON body';
    return { data: null, error: message };
  }
}
