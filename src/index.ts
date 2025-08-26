import { app, PORT } from './app';

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📧 Multi-Provider Email Service is ready!`);
  console.log(`🌐 Health check: http://localhost:${PORT}/health`);
  console.log(`📖 API documentation: http://localhost:${PORT}/`);
  console.log('');
  console.log('Available endpoints:');
  console.log(`  GET  /api/email/providers - Get available email providers`);
  console.log(`  POST /api/email/test     - Send test email`);
  console.log(`  POST /api/email/custom   - Send custom email`);
  console.log(`  POST /api/email/welcome  - Send welcome email`);
  console.log('');
  console.log('Supported providers:');
  console.log(`  📧 SendGrid  - Set SENDGRID_API_KEY in .env`);
  console.log(`  📧 Brevo     - Set BREVO_API_KEY in .env`);
  console.log(`  📧 MailerSend - Set MAILERSEND_API_KEY in .env`);
  console.log('');
  console.log('Usage examples:');
  console.log(`  # Send test email via specific provider:`);
  console.log(`  POST /api/email/test {"to":"test@example.com","from":"sender@example.com","provider":"sendgrid"}`);
  console.log(`  # Send to all providers:`);
  console.log(`  POST /api/email/test {"to":"test@example.com","from":"sender@example.com"}`);
  console.log('');
  console.log('Make sure to set your API keys in the .env file!');
});
