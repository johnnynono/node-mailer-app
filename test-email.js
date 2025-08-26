// File test đơn giản để kiểm tra gửi email
// Chạy: node test-email.js

const sgMail = require('@sendgrid/mail');
require('dotenv').config();

// Kiểm tra API key
if (!process.env.SENDGRID_API_KEY) {
  console.error('❌ SENDGRID_API_KEY không được set trong file .env');
  console.log('Hãy tạo file .env và thêm SENDGRID_API_KEY của bạn');
  process.exit(1);
}

// Set API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Email test
const testEmail = {
  to: process.env.TO_EMAIL || 'test@example.com',
  from: process.env.FROM_EMAIL || 'noreply@example.com',
  subject: 'Test Email từ SendGrid',
  text: 'Đây là email test từ SendGrid API',
  html: `
    <h2>Test Email từ SendGrid</h2>
    <p>Đây là email test từ SendGrid API</p>
    <p>Thời gian: ${new Date().toLocaleString('vi-VN')}</p>
    <p>Nếu bạn nhận được email này, cấu hình SendGrid của bạn đã hoạt động!</p>
  `
};

async function sendTestEmail() {
  try {
    console.log('📧 Đang gửi email test...');
    console.log(`📤 Từ: ${testEmail.from}`);
    console.log(`📥 Đến: ${testEmail.to}`);
    
    const response = await sgMail.send(testEmail);
    
    console.log('✅ Email đã được gửi thành công!');
    console.log('📧 Message ID:', response[0].headers['x-message-id']);
    
  } catch (error) {
    console.error('❌ Lỗi khi gửi email:');
    console.error(error.message);
    
    if (error.response) {
      console.error('Response body:', error.response.body);
    }
  }
}

// Chạy test
sendTestEmail();
