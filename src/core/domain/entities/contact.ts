import { z } from 'zod';

export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(100, { message: 'Name must be at most 100 characters.' }),
  email: z
    .string()
    .trim()
    .email({ message: 'Invalid email address.' })
    .max(255, { message: 'Email must be at most 255 characters.' }),
  subject: z
    .string()
    .trim()
    .min(3, { message: 'Subject must be at least 3 characters.' })
    .max(150, { message: 'Subject must be at most 150 characters.' }),
  message: z
    .string()
    .trim()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(5000, { message: 'Message must be at most 5000 characters.' }),
  website: z.string().optional(), // Honeypot field
});

export type ContactMessage = z.infer<typeof contactMessageSchema>;

export type ValidationResult =
  | { success: true; data: ContactMessage; isSpam?: false }
  | { success: false; errors: Record<string, string>; isSpam?: boolean };

export function validateContactMessage(input: unknown): ValidationResult {
  if (typeof input === 'object' && input !== null && 'website' in input) {
    const honeypot = (input as Record<string, unknown>).website;
    if (typeof honeypot === 'string' && honeypot.trim().length > 0) {
      return {
        success: false,
        errors: { website: 'Spam detected' },
        isSpam: true,
      };
    }
  }

  const parsed = contactMessageSchema.safeParse(input);

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] ? String(issue.path[0]) : 'general';
      if (!errors[field]) {
        errors[field] = issue.message;
      }
    }
    return {
      success: false,
      errors,
      isSpam: false,
    };
  }

  return {
    success: true,
    data: parsed.data,
  };
}
