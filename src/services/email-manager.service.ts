import { EmailProvider, EmailData, SendEmailResponse } from '../types/email';
import { SendGridService } from './sendgrid.service';
import { BrevoService } from './brevo.service';
import { MailerSendService } from './mailersend.service';

export class EmailManagerService {
  private providers: Map<string, EmailProvider> = new Map();

  constructor() {
    this.initializeProviders();
  }

  private initializeProviders(): void {
    // Initialize SendGrid
    if (process.env.SENDGRID_API_KEY) {
      this.providers.set('sendgrid', new SendGridService(process.env.SENDGRID_API_KEY));
    }

    // Initialize Brevo
    if (process.env.BREVO_API_KEY) {
      console.log('BREVO_API_KEY', process.env.BREVO_API_KEY);
      this.providers.set('brevo', new BrevoService(process.env.BREVO_API_KEY));
    }

    // Initialize MailerSend
    if (process.env.MAILERSEND_API_KEY) {
      this.providers.set('mailersend', new MailerSendService(process.env.MAILERSEND_API_KEY));
    }
  }

  getAvailableProviders(): string[] {
    return Array.from(this.providers.keys());
  }

  getProvider(providerName: string): EmailProvider | undefined {
    return this.providers.get(providerName.toLowerCase());
  }

  async sendEmailWithProvider(providerName: string, emailData: EmailData): Promise<SendEmailResponse> {
    const provider = this.getProvider(providerName);
    
    if (!provider) {
      return {
        success: false,
        message: `Provider '${providerName}' not found or not configured`,
        error: 'Provider not available',
        provider: providerName
      };
    }

    return provider.sendEmail(emailData);
  }

  async sendTestEmailWithProvider(providerName: string, to: string, from: string): Promise<SendEmailResponse> {
    const provider = this.getProvider(providerName);
    
    if (!provider) {
      return {
        success: false,
        message: `Provider '${providerName}' not found or not configured`,
        error: 'Provider not available',
        provider: providerName
      };
    }

    return provider.sendTestEmail(to, from);
  }

  async sendWelcomeEmailWithProvider(providerName: string, to: string, from: string, name: string): Promise<SendEmailResponse> {
    const provider = this.getProvider(providerName);
    
    if (!provider) {
      return {
        success: false,
        message: `Provider '${providerName}' not found or not configured`,
        error: 'Provider not available',
        provider: providerName
      };
    }

    return provider.sendWelcomeEmail(to, from, name);
  }

  async sendEmailToAllProviders(emailData: EmailData): Promise<SendEmailResponse[]> {
    const results: SendEmailResponse[] = [];
    
    for (const [name, provider] of this.providers) {
      try {
        const result = await provider.sendEmail(emailData);
        results.push(result);
      } catch (error) {
        results.push({
          success: false,
          message: `Failed to send email via ${name}`,
          error: error instanceof Error ? error.message : 'Unknown error',
          provider: name
        });
      }
    }

    return results;
  }

  async testAllProviders(to: string, from: string): Promise<SendEmailResponse[]> {
    const results: SendEmailResponse[] = [];
    
    for (const [name, provider] of this.providers) {
      try {
        const result = await provider.sendTestEmail(to, from);
        results.push(result);
      } catch (error) {
        results.push({
          success: false,
          message: `Failed to send test email via ${name}`,
          error: error instanceof Error ? error.message : 'Unknown error',
          provider: name
        });
      }
    }

    return results;
  }
}
