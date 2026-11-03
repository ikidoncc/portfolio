import { validateContactMessage, type ContactMessage } from '@core/domain/entities/contact';
import type { EmailSenderPort } from '@core/ports/email-sender.port';
import type { RateLimiterPort } from '@core/ports/rate-limiter.port';

export interface SendContactCommand {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
  clientIp?: string;
}

export type SendContactResult =
  | { success: true }
  | { success: false; error: 'VALIDATION_ERROR'; details: Record<string, string> }
  | { success: false; error: 'RATE_LIMIT_EXCEEDED'; message: string }
  | { success: false; error: 'DELIVERY_FAILED'; message: string };

export class SendContactMessageUseCase {
  constructor(
    private readonly emailSender: EmailSenderPort,
    private readonly rateLimiter: RateLimiterPort
  ) {}

  async execute(command: SendContactCommand): Promise<SendContactResult> {
    const clientKey = command.clientIp || 'unknown-client';

    if (this.rateLimiter.isRateLimited(clientKey)) {
      return {
        success: false,
        error: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests. Please try again later.',
      };
    }

    const validation = validateContactMessage(command);

    if (validation.isSpam) {
      // Silently drop spam without notifying bot
      return { success: true };
    }

    if (!validation.success) {
      return {
        success: false,
        error: 'VALIDATION_ERROR',
        details: validation.errors,
      };
    }

    try {
      await this.emailSender.send(validation.data);
      return { success: true };
    } catch {
      return {
        success: false,
        error: 'DELIVERY_FAILED',
        message: 'Could not send email at this moment. Please try again later.',
      };
    }
  }
}
