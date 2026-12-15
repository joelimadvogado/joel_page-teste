interface RateLimitEntry {
  timestamps: number[];
}

const buckets = new Map<string, RateLimitEntry>();
const MAX_BUCKETS = 1_000;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1_000
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;

  if (buckets.size > MAX_BUCKETS) {
    for (const [k, entry] of buckets) {
      const valid = entry.timestamps.filter((t) => t > cutoff);
      if (valid.length === 0) {
        buckets.delete(k);
      } else {
        entry.timestamps = valid;
      }
    }
  }

  const current = buckets.get(key)?.timestamps.filter((t) => t > cutoff) ?? [];

  if (current.length >= maxRequests) {
    const oldest = current[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1_000));
    buckets.set(key, { timestamps: current });
    return { allowed: false, retryAfterSeconds };
  }

  current.push(now);
  buckets.set(key, { timestamps: current });
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimits(): void {
  buckets.clear();
}
