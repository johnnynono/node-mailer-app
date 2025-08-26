export interface EmailData {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export interface SendEmailResponse {
  success: boolean;
  message: string;
  messageId?: string;
  error?: string;
  provider?: string;
}

export interface EmailTemplate {
  subject: string;
  text: string;
  html: string;
}

export interface EmailProvider {
  name: string;
  sendEmail(emailData: EmailData): Promise<SendEmailResponse>;
  sendTestEmail(to: string, from: string): Promise<SendEmailResponse>;
  sendWelcomeEmail(to: string, from: string, name: string): Promise<SendEmailResponse>;
}
