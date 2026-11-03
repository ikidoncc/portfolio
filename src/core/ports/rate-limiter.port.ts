export interface RateLimiterPort {
  isRateLimited(key: string): boolean;
}
