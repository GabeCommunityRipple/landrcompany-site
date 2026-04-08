// Simple in-memory rate limiter: max N submissions per IP per window
type Entry = { count: number; reset: number };
const store = new Map<string, Entry>();

export function checkRateLimit(ip: string, max = 3, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const entry = store.get(ip);
  if (!entry || now > entry.reset) {
    store.set(ip, { count: 1, reset: now + windowMs });
    return { allowed: true, remaining: max - 1 };
  }
  if (entry.count >= max) return { allowed: false, remaining: 0 };
  entry.count += 1;
  return { allowed: true, remaining: max - entry.count };
}
