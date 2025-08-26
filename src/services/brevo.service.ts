import * as SibApiV3Sdk from '@getbrevo/brevo';
import { EmailData, SendEmailResponse, EmailProvider } from '../types/email';

export class BrevoService implements EmailProvider {
  private apiInstance: SibApiV3Sdk.TransactionalEmailsApi;
  public name = 'Brevo';

  constructor(apiKey: string) {
    const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
    apiInstance.setApiKey(SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey, apiKey);
    this.apiInstance = apiInstance;
  }

  async sendEmail(emailData: EmailData): Promise<SendEmailResponse> {
    try {
      const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
      
      sendSmtpEmail.to = [{ email: emailData.to }];
      sendSmtpEmail.sender = { email: emailData.from };
      sendSmtpEmail.subject = emailData.subject;
      
      if (emailData.text) {
        sendSmtpEmail.textContent = emailData.text;
      }
      
      if (emailData.html) {
        sendSmtpEmail.htmlContent = emailData.html;
      }

      // Fallback: Brevo requires at least one of textContent or htmlContent
      if (!sendSmtpEmail.textContent && !sendSmtpEmail.htmlContent) {
        sendSmtpEmail.textContent = 'Hello from Brevo';
      }

      const response = await this.apiInstance.sendTransacEmail(sendSmtpEmail);
      
      return {
        success: true,
        message: 'Email sent successfully via Brevo',
        messageId: response.body?.messageId || 'unknown',
        provider: this.name
      };
    } catch (error) {
      const details = (error as any)?.response?.body;
      if (details) {
        console.error('Error sending email via Brevo:', JSON.stringify(details));
      } else {
        console.error('Error sending email via Brevo:', error);
      }
      return {
        success: false,
        message: 'Failed to send email via Brevo',
        error: details ? JSON.stringify(details) : (error instanceof Error ? error.message : 'Unknown error'),
        provider: this.name
      };
    }
  }

  async sendTestEmail(to: string, from: string): Promise<SendEmailResponse> {
    const testEmailData: EmailData = {
      to,
      from,
      subject: 'Test Email from Brevo',
      text: 'This is a test email sent from Brevo API.',
      html: `
        <h2>Test Email from Brevo</h2>
        <p>This is a test email sent from Brevo API.</p>
        <p>Time: ${new Date().toLocaleString()}</p>
        <p>If you receive this email, your Brevo configuration is working correctly!</p>
      `
    };

    return this.sendEmail(testEmailData);
  }

  async sendWelcomeEmail(to: string, from: string, name: string): Promise<SendEmailResponse> {
    const welcomeEmailData: EmailData = {
      to,
      from,
      subject: `Welcome ${name}!`,
      text: `Welcome ${name}! Thank you for joining our service.`,
      html: `
        <h2>Welcome ${name}!</h2>
        <p>Thank you for joining our service.</p>
        <p>We're excited to have you on board!</p>
        <p>Best regards,<br>Your Team</p>
      `
    };

    return this.sendEmail(welcomeEmailData);
  }
}
