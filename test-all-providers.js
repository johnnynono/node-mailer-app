// File test để kiểm tra tất cả các provider email
// Chạy: node test-all-providers.js

require('dotenv').config();

console.log('🚀 Testing Multi-Provider Email Service...\n');

// Kiểm tra các API key
const providers = {
  sendgrid: process.env.SENDGRID_API_KEY,
  brevo: process.env.BREVO_API_KEY,
  mailersend: process.env.MAILERSEND_API_KEY
};

console.log('📋 Available API Keys:');
Object.entries(providers).forEach(([name, key]) => {
  if (key) {
    console.log(`  ✅ ${name}: ${key.substring(0, 20)}...`);
  } else {
    console.log(`  ❌ ${name}: Not configured`);
  }
});

console.log('\n📧 Email Configuration:');
console.log(`  From: ${process.env.FROM_EMAIL || 'Not set'}`);
console.log(`  To: ${process.env.TO_EMAIL || 'Not set'}`);

// Test function
async function testProvider(providerName, apiKey) {
  if (!apiKey) {
    console.log(`\n❌ ${providerName}: Skipped (no API key)`);
    return;
  }

  console.log(`\n🧪 Testing ${providerName}...`);
  
  try {
    // Test với SendGrid
    if (providerName === 'sendgrid') {
      const sgMail = require('@sendgrid/mail');
      sgMail.setApiKey(apiKey);
      
      const msg = {
        to: process.env.TO_EMAIL || 'test@example.com',
        from: process.env.FROM_EMAIL || 'noreply@example.com',
        subject: `Test from ${providerName}`,
        text: `This is a test email from ${providerName}`,
        html: `<h2>Test from ${providerName}</h2><p>This is a test email from ${providerName}</p>`
      };
      
      const response = await sgMail.send(msg);
      console.log(`  ✅ ${providerName}: Email sent successfully!`);
      console.log(`     Message ID: ${response[0]?.headers['x-message-id'] || 'unknown'}`);
    }
    
    // Test với Brevo
    else if (providerName === 'brevo') {
      const SibApiV3Sdk = require('@getbrevo/brevo');
      const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
      apiInstance.setApiKey(SibApiV3Sdk.TransactionalEmailsApiApiKeys.apiKey, apiKey);
      
      const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
      sendSmtpEmail.to = [{ email: process.env.TO_EMAIL || 'test@example.com' }];
      sendSmtpEmail.sender = { email: process.env.FROM_EMAIL || 'noreply@example.com' };
      sendSmtpEmail.subject = `Test from ${providerName}`;
      sendSmtpEmail.textContent = `This is a test email from ${providerName}`;
      sendSmtpEmail.htmlContent = `<h2>Test from ${providerName}</h2><p>This is a test email from ${providerName}</p>`;
      
      const response = await apiInstance.sendTransacEmail(sendSmtpEmail);
      console.log(`  ✅ ${providerName}: Email sent successfully!`);
      console.log(`     Message ID: ${response.messageId}`);
    }
    
    // Test với MailerSend
    else if (providerName === 'mailersend') {
      const { MailerSend, EmailParams, Sender, Recipient } = require('mailersend');
      const mailerSend = new MailerSend({ apiKey });
      
      const sentFrom = new Sender(process.env.FROM_EMAIL || 'noreply@example.com');
      const recipients = [new Recipient(process.env.TO_EMAIL || 'test@example.com')];
      
      const emailParams = new EmailParams()
        .setFrom(sentFrom)
        .setTo(recipients)
        .setSubject(`Test from ${providerName}`)
        .setText(`This is a test email from ${providerName}`)
        .setHtml(`<h2>Test from ${providerName}</h2><p>This is a test email from ${providerName}</p>`);
      
      const response = await mailerSend.email.send(emailParams);
      console.log(`  ✅ ${providerName}: Email sent successfully!`);
      console.log(`     Message ID: ${response.headers['x-message-id'] || 'unknown'}`);
    }
    
  } catch (error) {
    console.log(`  ❌ ${providerName}: Failed to send email`);
    console.log(`     Error: ${error.message}`);
    
    if (error.response && error.response.body) {
      console.log(`     Details: ${JSON.stringify(error.response.body, null, 2)}`);
    }
  }
}

// Test tất cả các provider
async function testAllProviders() {
  console.log('\n🚀 Starting tests...\n');
  
  for (const [name, key] of Object.entries(providers)) {
    await testProvider(name, key);
  }
  
  console.log('\n🎉 Testing completed!');
  console.log('\n📚 Next steps:');
  console.log('1. Check your email inbox for test emails');
  console.log('2. Start the server: npm run dev');
  console.log('3. Test API endpoints at http://localhost:3000');
}

// Chạy test
testAllProviders().catch(console.error);
