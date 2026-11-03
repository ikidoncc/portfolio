import { describe, it, expect, vi, beforeEach } from 'vitest';
import { SendContactMessageUseCase } from '@core/use-cases/send-contact-message.use-case';
import type { EmailSenderPort } from '@core/ports/email-sender.port';
import type { RateLimiterPort } from '@core/ports/rate-limiter.port';

describe('SendContactMessageUseCase', () => {
  let mockEmailSender: EmailSenderPort;
  let mockRateLimiter: RateLimiterPort;
  let useCase: SendContactMessageUseCase;

  const validCommand = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    subject: 'Collaboration',
    message: 'Hello João, I saw your portfolio and would like to talk about an opportunity.',
    clientIp: '127.0.0.1',
  };

  beforeEach(() => {
    mockEmailSender = {
      send: vi.fn().mockResolvedValue(undefined),
    };
    mockRateLimiter = {
      isRateLimited: vi.fn().mockReturnValue(false),
    };
    useCase = new SendContactMessageUseCase(mockEmailSender, mockRateLimiter);
  });

  it('should deliver message via email sender when input is valid and rate limit is not exceeded', async () => {
    const result = await useCase.execute(validCommand);

    expect(result.success).toBe(true);
    expect(mockEmailSender.send).toHaveBeenCalledTimes(1);
    expect(mockEmailSender.send).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        subject: 'Collaboration',
      })
    );
  });

  it('should reject without sending email when validation fails', async () => {
    const result = await useCase.execute({ ...validCommand, email: 'invalid-email' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toBe('VALIDATION_ERROR');
    }
    expect(mockEmailSender.send).not.toHaveBeenCalled();
  });

  it('should reject with RATE_LIMIT_EXCEEDED without sending email when rate limit is tripped', async () => {
    vi.mocked(mockRateLimiter.isRateLimited).mockReturnValue(true);

    const result = await useCase.execute(validCommand);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toBe('RATE_LIMIT_EXCEEDED');
    }
    expect(mockEmailSender.send).not.toHaveBeenCalled();
  });

  it('should silently drop message without calling email sender when honeypot is filled (spam bot protection)', async () => {
    const result = await useCase.execute({ ...validCommand, website: 'http://bot.evil' });

    expect(result.success).toBe(true); // Return success to not disclose honeypot presence to bot
    expect(mockEmailSender.send).not.toHaveBeenCalled();
  });
});
