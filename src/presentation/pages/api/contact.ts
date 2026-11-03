import type { APIRoute } from 'astro';
import { SendContactMessageUseCase } from '@core/use-cases/send-contact-message.use-case';
import { GmailSmtpSender } from '@infrastructure/email/gmail-smtp-sender';
import { InMemoryRateLimiter } from '@infrastructure/security/in-memory-rate-limiter';

export const prerender = false;

// Global rate limiter singleton across requests
const globalRateLimiter = new InMemoryRateLimiter({
  maxRequests: 5,
  windowMs: 10 * 60 * 1000, // 5 requests per 10 minutes
});

function getClientIp(request: Request, clientAddress?: string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return clientAddress || 'unknown';
}

export async function handleContactPost(
  request: Request,
  useCase: SendContactMessageUseCase,
  clientIp: string
): Promise<Response> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'INVALID_JSON',
        message: 'Malformed JSON payload in request body.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  if (typeof body !== 'object' || body === null) {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'INVALID_BODY',
        message: 'Request body must be a JSON object.',
      }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  const payload = body as Record<string, unknown>;

  const result = await useCase.execute({
    name: typeof payload.name === 'string' ? payload.name : '',
    email: typeof payload.email === 'string' ? payload.email : '',
    subject: typeof payload.subject === 'string' ? payload.subject : '',
    message: typeof payload.message === 'string' ? payload.message : '',
    website: typeof payload.website === 'string' ? payload.website : undefined,
    clientIp,
  });

  if (!result.success) {
    if (result.error === 'RATE_LIMIT_EXCEEDED') {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'RATE_LIMIT_EXCEEDED',
          message: result.message,
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': '600',
          },
        }
      );
    }

    if (result.error === 'VALIDATION_ERROR') {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'VALIDATION_ERROR',
          details: result.details,
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        success: false,
        error: 'DELIVERY_FAILED',
        message: result.message,
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }

  return new Response(
    JSON.stringify({
      success: true,
      message: 'Message sent successfully.',
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    }
  );
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const clientIp = getClientIp(request, clientAddress);

  try {
    const emailSender = new GmailSmtpSender();
    const useCase = new SendContactMessageUseCase(emailSender, globalRateLimiter);
    return await handleContactPost(request, useCase, clientIp);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal Server Error';
    return new Response(
      JSON.stringify({
        success: false,
        error: 'SERVER_CONFIGURATION_ERROR',
        message,
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
};

export const ALL: APIRoute = async () => {
  return new Response(
    JSON.stringify({
      success: false,
      error: 'METHOD_NOT_ALLOWED',
      message: 'Only POST method is allowed on this endpoint.',
    }),
    {
      status: 405,
      headers: {
        'Content-Type': 'application/json',
        Allow: 'POST',
      },
    }
  );
};
