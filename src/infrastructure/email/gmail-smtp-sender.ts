import nodemailer, { type Transporter } from 'nodemailer';
import type { ContactMessage } from '@core/domain/entities/contact';
import type { EmailSenderPort } from '@core/ports/email-sender.port';

export interface GmailSmtpSenderConfig {
  user: string;
  appPassword: string;
  recipientEmail: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export class GmailSmtpSender implements EmailSenderPort {
  private readonly transporter: Transporter;
  private readonly config: GmailSmtpSenderConfig;

  constructor(config?: Partial<GmailSmtpSenderConfig>) {
    const user = config?.user || process.env.GMAIL_USER || '';
    const appPassword = config?.appPassword || process.env.GMAIL_APP_PASSWORD || '';
    const recipientEmail = config?.recipientEmail || process.env.CONTACT_RECIPIENT_EMAIL || user;

    if (!user || !appPassword || !recipientEmail) {
      throw new Error(
        'Gmail SMTP credentials are not configured. Please set GMAIL_USER, GMAIL_APP_PASSWORD, and CONTACT_RECIPIENT_EMAIL.'
      );
    }

    this.config = { user, appPassword, recipientEmail };
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: this.config.user,
        pass: this.config.appPassword,
      },
    });
  }

  async send(message: ContactMessage): Promise<void> {
    const sanitizedName = escapeHtml(message.name);
    const sanitizedEmail = escapeHtml(message.email);
    const sanitizedSubject = escapeHtml(message.subject);
    const sanitizedMessage = escapeHtml(message.message).replace(/\n/g, '<br />');

    const textContent = [
      `New message received via Portfolio Contact Form:`,
      `-------------------------------------------------`,
      `From: ${message.name} (${message.email})`,
      `Subject: ${message.subject}`,
      `Date: ${new Date().toISOString()}`,
      `-------------------------------------------------`,
      ``,
      message.message,
    ].join('\n');

    const htmlContent = `
      <div style="font-family: sans-serif; max-width: 600px; color: #1a1a1a; line-height: 1.5;">
        <h2 style="color: #7c3aed; border-bottom: 2px solid #e5e7eb; padding-bottom: 8px;">
          New Portfolio Message
        </h2>
        <p><strong>From:</strong> ${sanitizedName} &lt;<a href="mailto:${sanitizedEmail}">${sanitizedEmail}</a>&gt;</p>
        <p><strong>Subject:</strong> ${sanitizedSubject}</p>
        <div style="background: #f9fafb; border: 1px solid #e5e7eb; padding: 16px; border-radius: 8px; margin-top: 16px;">
          <p style="margin: 0; white-space: pre-wrap;">${sanitizedMessage}</p>
        </div>
        <p style="font-size: 12px; color: #6b7280; margin-top: 24px;">
          Sent automatically from the Portfolio website contact form.
        </p>
      </div>
    `;

    await this.transporter.sendMail({
      from: `"${message.name} via Portfolio" <${this.config.user}>`,
      to: this.config.recipientEmail,
      replyTo: message.email,
      subject: `[Portfolio Contact] ${message.subject}`,
      text: textContent,
      html: htmlContent,
    });
  }
}
