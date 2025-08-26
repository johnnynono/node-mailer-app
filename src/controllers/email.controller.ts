import { Request, Response } from 'express';
import { EmailManagerService } from '../services/email-manager.service';
import { EmailData } from '../types/email';

export class EmailController {
  private emailManager: EmailManagerService;

  constructor(emailManager: EmailManagerService) {
    this.emailManager = emailManager;
  }

  async getAvailableProviders(req: Request, res: Response): Promise<void> {
    try {
      const providers = this.emailManager.getAvailableProviders();
      res.status(200).json({
        success: true,
        providers,
        count: providers.length
      });
    } catch (error) {
      console.error('Error getting providers:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async sendTestEmail(req: Request, res: Response): Promise<void> {
    try {
      const { to, from, provider } = req.body;

      if (!to || !from) {
        res.status(400).json({
          success: false,
          message: 'Missing required fields: to and from'
        });
        return;
      }

      let result;
      if (provider) {
        // Send via specific provider
        result = await this.emailManager.sendTestEmailWithProvider(provider, to, from);
      } else {
        // Send via all available providers
        const results = await this.emailManager.testAllProviders(to, from);
        result = {
          success: results.some(r => r.success),
          message: `Test emails sent to ${results.length} providers`,
          results,
          summary: {
            total: results.length,
            successful: results.filter(r => r.success).length,
            failed: results.filter(r => !r.success).length
          }
        };
      }
      
      if (result.success) {
        res.status(200).json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('Error in sendTestEmail controller:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async sendCustomEmail(req: Request, res: Response): Promise<void> {
    try {
      const { provider, ...emailData } = req.body;

      if (!emailData.to || !emailData.from || !emailData.subject) {
        res.status(400).json({
          success: false,
          message: 'Missing required fields: to, from, and subject'
        });
        return;
      }

      let result;
      if (provider) {
        // Send via specific provider
        result = await this.emailManager.sendEmailWithProvider(provider, emailData);
      } else {
        // Send via all available providers
        const results = await this.emailManager.sendEmailToAllProviders(emailData);
        result = {
          success: results.some(r => r.success),
          message: `Custom emails sent to ${results.length} providers`,
          results,
          summary: {
            total: results.length,
            successful: results.filter(r => r.success).length,
            failed: results.filter(r => !r.success).length
          }
        };
      }
      
      if (result.success) {
        res.status(200).json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('Error in sendCustomEmail controller:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }

  async sendWelcomeEmail(req: Request, res: Response): Promise<void> {
    try {
      const { to, from, name, provider } = req.body;

      if (!to || !from || !name) {
        res.status(400).json({
          success: false,
          message: 'Missing required fields: to, from, and name'
        });
        return;
      }

      let result;
      if (provider) {
        // Send via specific provider
        result = await this.emailManager.sendWelcomeEmailWithProvider(provider, to, from, name);
      } else {
        // Send via all available providers
        const results = await Promise.all(
          this.emailManager.getAvailableProviders().map(p => 
            this.emailManager.sendWelcomeEmailWithProvider(p, to, from, name)
          )
        );
        result = {
          success: results.some(r => r.success),
          message: `Welcome emails sent to ${results.length} providers`,
          results,
          summary: {
            total: results.length,
            successful: results.filter(r => r.success).length,
            failed: results.filter(r => !r.success).length
          }
        };
      }
      
      if (result.success) {
        res.status(200).json(result);
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      console.error('Error in sendWelcomeEmail controller:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
}
