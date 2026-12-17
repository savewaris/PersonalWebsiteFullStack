import crypto from 'crypto';

const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

// The admin password is the signing secret (SESSION_SECRET overrides it); no secret means no sessions.
function secret(): string | null {
  return process.env.SESSION_SECRET || process.env.ADMIN_PASSWORD || null;
}

function sign(payload: string, key: string): string {
  return crypto.createHmac('sha256', key).update(payload).digest('hex');
}

/** Signed, expiring session token: `<expiryMs>.<hmac>`. Returns null when no secret is configured. */
export function createSessionToken(): string | null {
  const key = secret();
  if (!key) return null;
  const exp = String(Date.now() + SESSION_MS);
  return `${exp}.${sign(exp, key)}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  const key = secret();
  if (!key || !token) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || !(Number(exp) > Date.now())) return false;
  const expected = Buffer.from(sign(exp, key));
  const given = Buffer.from(sig);
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}
