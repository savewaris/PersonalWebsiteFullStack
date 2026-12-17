import { prisma } from '@/lib/prisma';
import { apiSuccess, apiError, parseJsonBody, requireAuthSession, revalidatePortfolioData, handleDbError } from '@/lib/api-utils';
import { dispatchMessageNotification } from '@/lib/notifications';

export async function GET() {
  const authError = await requireAuthSession();
  if (authError) return authError;

  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return apiSuccess(messages);
  } catch (error: any) {
    return apiError('Failed to fetch messages', 500, error?.message);
  }
}

// shortcut: in-memory per-instance limit (resets on restart), move to a shared store if abuse continues
const sendLog = new Map<string, number[]>();
const SEND_LIMIT = 5;
const SEND_WINDOW_MS = 10 * 60 * 1000;

function tooManySends(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of sendLog) {
    if (times.every((t) => now - t > SEND_WINDOW_MS)) sendLog.delete(key);
  }
  const recent = (sendLog.get(ip) ?? []).filter((t) => now - t <= SEND_WINDOW_MS);
  recent.push(now);
  sendLog.set(ip, recent);
  return recent.length > SEND_LIMIT;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (tooManySends(ip)) {
    return apiError('Too many messages. Please try again in a few minutes.', 429);
  }

  const { data, error } = await parseJsonBody<{
    name?: string;
    email?: string;
    message?: string;
  }>(request);

  if (error || !data?.name || !data?.email || !data?.message) {
    return apiError('Name, email, and message are required fields', 400);
  }

  if (data.name.length > 100 || data.email.length > 254 || data.message.length > 5000) {
    return apiError('Name, email or message is too long', 400);
  }

  // Basic email pattern check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email.trim())) {
    return apiError('Please provide a valid email address', 400);
  }

  try {
    const newMessage = await prisma.message.create({
      data: {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        message: data.message.trim(),
      },
    });

    // Trigger non-blocking real-time notification (Discord webhook or email)
    dispatchMessageNotification({
      name: newMessage.name,
      email: newMessage.email,
      message: newMessage.message,
      createdAt: newMessage.createdAt,
    }).catch((err) => console.error('[API_MESSAGES] Notification dispatch failed:', err));

    revalidatePortfolioData();
    return apiSuccess(newMessage, 201);
  } catch (err: any) {
    return handleDbError('Failed to send message', err);
  }
}
