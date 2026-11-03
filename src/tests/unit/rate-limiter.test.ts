import { describe, it, expect, vi, beforeEach } from 'vitest';
import { InMemoryRateLimiter } from '@infrastructure/security/in-memory-rate-limiter';

describe('InMemoryRateLimiter', () => {
  beforeEach(() => {
    vi.useRealTimers();
  });

  it('should allow requests within limit', () => {
    const rateLimiter = new InMemoryRateLimiter({ maxRequests: 2, windowMs: 1000 });
    const ip = '192.168.1.1';

    expect(rateLimiter.isRateLimited(ip)).toBe(false);
    expect(rateLimiter.isRateLimited(ip)).toBe(false);
  });

  it('should block requests when limit is exceeded within the window', () => {
    const rateLimiter = new InMemoryRateLimiter({ maxRequests: 2, windowMs: 1000 });
    const ip = '192.168.1.2';

    rateLimiter.isRateLimited(ip); // request 1
    rateLimiter.isRateLimited(ip); // request 2
    expect(rateLimiter.isRateLimited(ip)).toBe(true); // request 3 exceeds limit
  });

  it('should reset limit after window duration passes', () => {
    vi.useFakeTimers();
    const rateLimiter = new InMemoryRateLimiter({ maxRequests: 2, windowMs: 1000 });
    const ip = '192.168.1.3';

    rateLimiter.isRateLimited(ip);
    rateLimiter.isRateLimited(ip);
    expect(rateLimiter.isRateLimited(ip)).toBe(true);

    vi.advanceTimersByTime(1001);

    expect(rateLimiter.isRateLimited(ip)).toBe(false);
  });
});
