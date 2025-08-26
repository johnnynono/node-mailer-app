import sgMail from '@sendgrid/mail';
import { EmailData, SendEmailResponse, EmailProvider } from '../types/email';

export class SendGridService implements EmailProvider {
  private apiKey: string;
  public name = 'SendGrid';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    sgMail.setApiKey(this.apiKey);
  }

  async sendEmail(emailData: EmailData): Promise<SendEmailResponse> {
    try {
      const msg: any = {
        to: emailData.to,
        from: emailData.from,
        subject: emailData.subject,
        ...(emailData.text && { text: emailData.text }),
        ...(emailData.html && { html: emailData.html }),
      };

      const response = await sgMail.send(msg);
      
      return {
        success: true,
        message: 'Email sent successfully via SendGrid',
        messageId: response[0]?.headers['x-message-id'] || 'unknown',
        provider: this.name
      };
    } catch (error) {
      console.error('Error sending email via SendGrid:', error);
      return {
        success: false,
        message: 'Failed to send email via SendGrid',
        error: error instanceof Error ? error.message : 'Unknown error',
        provider: this.name
      };
    }
  }

  async sendTestEmail(to: string, from: string): Promise<SendEmailResponse> {
    const testEmailData: EmailData = {
      to,
      from,
      subject: 'Test Email from SendGrid',
      text: 'This is a test email sent from SendGrid API.',
      html: `
        <h2>Test Email from SendGrid</h2>
        <p>This is a test email sent from SendGrid API.</p>
        <p>Time: ${new Date().toLocaleString()}</p>
        <p>If you receive this email, your SendGrid configuration is working correctly!</p>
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
