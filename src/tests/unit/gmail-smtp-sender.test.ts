import { describe, it, expect, vi, beforeEach } from 'vitest';
import nodemailer from 'nodemailer';
import { GmailSmtpSender } from '@infrastructure/email/gmail-smtp-sender';

vi.mock('nodemailer');

describe('GmailSmtpSender', () => {
  const mockSendMail = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(nodemailer.createTransport).mockReturnValue({
      sendMail: mockSendMail.mockResolvedValue({ messageId: 'test-msg-id' }),
    } as unknown as ReturnType<typeof nodemailer.createTransport>);
  });

  it('should initialize transporter with provided Gmail credentials and dispatch email', async () => {
    const sender = new GmailSmtpSender({
      user: 'sender@gmail.com',
      appPassword: 'app-password-xyz',
      recipientEmail: 'joao@example.com',
    });

    await sender.send({
      name: 'Linus Torvalds',
      email: 'linus@kernel.org',
      subject: 'Kernel Discussion',
      message: 'Interesting portfolio project with C and SDL3.',
    });

    expect(nodemailer.createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        service: 'gmail',
        auth: {
          user: 'sender@gmail.com',
          pass: 'app-password-xyz',
        },
      })
    );

    expect(mockSendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: '"Linus Torvalds via Portfolio" <sender@gmail.com>',
        to: 'joao@example.com',
        replyTo: 'linus@kernel.org',
        subject: '[Portfolio Contact] Kernel Discussion',
        text: expect.stringContaining('Interesting portfolio project with C and SDL3.'),
        html: expect.stringContaining('Interesting portfolio project with C and SDL3.'),
      })
    );
  });

  it('should escape HTML characters in message body to prevent client-side injection in email viewers', async () => {
    const sender = new GmailSmtpSender({
      user: 'sender@gmail.com',
      appPassword: 'app-password-xyz',
      recipientEmail: 'joao@example.com',
    });

    await sender.send({
      name: 'Security Researcher',
      email: 'sec@example.com',
      subject: 'Testing <script>alert(1)</script>',
      message: '<script>alert("XSS")</script> & <b>bold</b>',
    });

    expect(mockSendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        html: expect.not.stringContaining('<script>alert("XSS")</script>'),
      })
    );
  });

  it('should throw an informative error if required credentials are missing when instantiated', () => {
    expect(() => {
      new GmailSmtpSender({
        user: '',
        appPassword: '',
        recipientEmail: '',
      });
    }).toThrow('Gmail SMTP credentials are not configured');
  });
});
