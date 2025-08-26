import { Router } from 'express';
import { EmailController } from '../controllers/email.controller';

export function createEmailRoutes(emailController: EmailController): Router {
  const router = Router();

  // Get available email providers
  router.get('/providers', (req, res) => emailController.getAvailableProviders(req, res));

  // Route to send a test email
  router.post('/test', (req, res) => emailController.sendTestEmail(req, res));

  // Route to send a custom email
  router.post('/custom', (req, res) => emailController.sendCustomEmail(req, res));

  // Route to send a welcome email
  router.post('/welcome', (req, res) => emailController.sendWelcomeEmail(req, res));

  return router;
}
