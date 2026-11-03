import type { ContactMessage } from '@core/domain/entities/contact';

export interface EmailSenderPort {
  send(message: ContactMessage): Promise<void>;
}
