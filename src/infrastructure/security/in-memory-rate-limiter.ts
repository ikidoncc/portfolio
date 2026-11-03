import type { RateLimiterPort } from '@core/ports/rate-limiter.port';

interface RateLimiterOptions {
  maxRequests: number;
  windowMs: number;
}

interface ClientRecord {
  count: number;
  resetTime: number;
}

export class InMemoryRateLimiter implements RateLimiterPort {
  private readonly records = new Map<string, ClientRecord>();
  private readonly maxRequests: number;
  private readonly windowMs: number;

  constructor(options: RateLimiterOptions = { maxRequests: 5, windowMs: 15 * 60 * 1000 }) {
    this.maxRequests = options.maxRequests;
    this.windowMs = options.windowMs;
  }

  isRateLimited(key: string): boolean {
    const now = Date.now();
    const existing = this.records.get(key);

    if (!existing || now >= existing.resetTime) {
      this.records.set(key, {
        count: 1,
        resetTime: now + this.windowMs,
      });
      return false;
    }

    if (existing.count >= this.maxRequests) {
      return true;
    }

    existing.count += 1;
    return false;
  }
}
