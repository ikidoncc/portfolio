import { describe, it, expect } from 'vitest';
import { validateContactMessage } from '@core/domain/entities/contact';

describe('ContactMessage Entity & Validation', () => {
  const validPayload = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    subject: 'Project Collaboration',
    message: 'Hello João, I saw your portfolio and would like to talk about an opportunity.',
  };

  it('should successfully validate a well-formed contact message', () => {
    const result = validateContactMessage(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Ada Lovelace');
      expect(result.data.email).toBe('ada@example.com');
      expect(result.data.subject).toBe('Project Collaboration');
    }
  });

  it('should fail when name is empty or shorter than 2 characters', () => {
    const result = validateContactMessage({ ...validPayload, name: 'A' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.name).toBeDefined();
    }
  });

  it('should fail when email is invalid', () => {
    const result = validateContactMessage({ ...validPayload, email: 'not-an-email' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.email).toBeDefined();
    }
  });

  it('should fail when subject is shorter than 3 characters', () => {
    const result = validateContactMessage({ ...validPayload, subject: 'Hi' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.subject).toBeDefined();
    }
  });

  it('should fail when message is shorter than 10 characters', () => {
    const result = validateContactMessage({ ...validPayload, message: 'Too short' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.message).toBeDefined();
    }
  });

  it('should identify honeypot spam attempt when honeypot field is filled', () => {
    const result = validateContactMessage({ ...validPayload, website: 'http://spam.bot' });
    expect(result.isSpam).toBe(true);
  });
});
