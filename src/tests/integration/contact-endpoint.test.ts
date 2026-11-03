import { describe, it, expect, vi, beforeEach } from 'vitest';
import { handleContactPost } from '@presentation/pages/api/contact';
import type { EmailSenderPort } from '@core/ports/email-sender.port';
import type { RateLimiterPort } from '@core/ports/rate-limiter.port';
import { SendContactMessageUseCase } from '@core/use-cases/send-contact-message.use-case';

describe('POST /api/contact Endpoint Integration', () => {
  let mockEmailSender: EmailSenderPort;
  let mockRateLimiter: RateLimiterPort;
  let useCase: SendContactMessageUseCase;

  beforeEach(() => {
    mockEmailSender = {
      send: vi.fn().mockResolvedValue(undefined),
    };
    mockRateLimiter = {
      isRateLimited: vi.fn().mockReturnValue(false),
    };
    useCase = new SendContactMessageUseCase(mockEmailSender, mockRateLimiter);
  });

  const createRequest = (body: unknown, clientIp = '127.0.0.1') => {
    return new Request('https://portfolio.local/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': clientIp,
      },
      body: JSON.stringify(body),
    });
  };

  it('should return 200 with success status when payload is valid', async () => {
    const request = createRequest({
      name: 'Margaret Hamilton',
      email: 'margaret@apollo.nasa.gov',
      subject: 'Software Engineering Inquiry',
      message: 'Impressive systems programming focus on your portfolio!',
    });

    const response = await handleContactPost(request, useCase, '127.0.0.1');
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.success).toBe(true);
    expect(json.message).toBe('Message sent successfully.');
    expect(mockEmailSender.send).toHaveBeenCalledTimes(1);
  });

  it('should return 400 with validation errors when body is invalid', async () => {
    const request = createRequest({
      name: 'M',
      email: 'invalid-email',
      subject: '',
      message: 'Too short',
    });

    const response = await handleContactPost(request, useCase, '127.0.0.1');
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.success).toBe(false);
    expect(json.error).toBe('VALIDATION_ERROR');
    expect(json.details).toBeDefined();
    expect(mockEmailSender.send).not.toHaveBeenCalled();
  });

  it('should return 429 when rate limit is exceeded for client IP', async () => {
    vi.mocked(mockRateLimiter.isRateLimited).mockReturnValue(true);

    const request = createRequest({
      name: 'Margaret Hamilton',
      email: 'margaret@apollo.nasa.gov',
      subject: 'Software Engineering Inquiry',
      message: 'Impressive systems programming focus on your portfolio!',
    });

    const response = await handleContactPost(request, useCase, '127.0.0.1');
    const json = await response.json();

    expect(response.status).toBe(429);
    expect(json.success).toBe(false);
    expect(json.error).toBe('RATE_LIMIT_EXCEEDED');
    expect(mockEmailSender.send).not.toHaveBeenCalled();
  });

  it('should return 400 when request body is not valid JSON', async () => {
    const request = new Request('https://portfolio.local/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: 'invalid-json{',
    });

    const response = await handleContactPost(request, useCase, '127.0.0.1');
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.success).toBe(false);
    expect(json.error).toBe('INVALID_JSON');
  });
});
