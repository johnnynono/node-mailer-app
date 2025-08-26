import { MailerSend, EmailParams, Sender, Recipient } from 'mailersend';
import { EmailData, SendEmailResponse, EmailProvider } from '../types/email';

export class MailerSendService implements EmailProvider {
  private mailerSend: MailerSend;
  public name = 'MailerSend';

  constructor(apiKey: string) {
    this.mailerSend = new MailerSend({ apiKey });
  }

  async sendEmail(emailData: EmailData): Promise<SendEmailResponse> {
    try {
      const sentFrom = new Sender(emailData.from);
      const recipients = [new Recipient(emailData.to)];

      const emailParams = new EmailParams()
        .setFrom(sentFrom)
        .setTo(recipients)
        .setSubject(emailData.subject);

      if (emailData.text) {
        emailParams.setText(emailData.text);
      }
      
      if (emailData.html) {
        emailParams.setHtml(emailData.html);
      }

      const response = await this.mailerSend.email.send(emailParams);
      
      return {
        success: true,
        message: 'Email sent successfully via MailerSend',
        messageId: response.headers['x-message-id'] || 'unknown',
        provider: this.name
      };
    } catch (error) {
      console.error('Error sending email via MailerSend:', error);
      return {
        success: false,
        message: 'Failed to send email via MailerSend',
        error: error instanceof Error ? error.message : 'Unknown error',
        provider: this.name
      };
    }
  }

  async sendTestEmail(to: string, from: string): Promise<SendEmailResponse> {
    const testEmailData: EmailData = {
      to,
      from,
      subject: 'Test Email from MailerSend',
      text: 'This is a test email sent from MailerSend API.',
      html: `
        <h2>Test Email from MailerSend</h2>
        <p>This is a test email sent from MailerSend API.</p>
        <p>Time: ${new Date().toLocaleString()}</p>
        <p>If you receive this email, your MailerSend configuration is working correctly!</p>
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
