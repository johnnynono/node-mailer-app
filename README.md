# Multi-Provider Email Service

A Node.js TypeScript application to send and test emails using multiple providers: **SendGrid**, **Brevo** (Sendinblue), and **MailerSend**.

## 🌟 Features

- ✅ **Multi-Provider Support**: SendGrid, Brevo, MailerSend
- ✅ **Flexible Email Sending**: Send via a specific provider or all providers
- ✅ **Unified API**: One API surface for all providers
- ✅ **Provider Management**: Auto-detection and management of providers
- ✅ **Comprehensive Testing**: Test tools for each provider
- ✅ **TypeScript Support**: Full type safety
- ✅ **Error Handling**: Detailed error handling per provider

## 🚀 Setup

1. Clone repository:
```bash
git clone <repository-url>
cd ai_sendgrid
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` from the example:
```bash
cp env.example .env
```

4. Update `.env` with your API keys and config:
```env
# SendGrid API Key
SENDGRID_API_KEY=your_sendgrid_api_key_here

# Brevo API Key (REST v3 key; starts with xkeysib-)
BREVO_API_KEY=your_brevo_api_key_here

# MailerSend API Key
MAILERSEND_API_KEY=your_mailersend_api_key_here

# Email configuration
FROM_EMAIL=your_verified_sender@example.com
TO_EMAIL=recipient@example.com

# Server configuration
PORT=3000
```

## 🔑 Getting API Keys

### SendGrid
1. Sign up at [SendGrid](https://sendgrid.com/)
2. Go to Settings → API Keys
3. Create an API Key with "Mail Send" permission

### Brevo (Sendinblue)
1. Sign up at [Brevo](https://www.brevo.com/)
2. Go to SMTP & API → API Keys
3. Create an API v3 key (format starts with `xkeysib-`)
   - Note: Do not use SMTP key (`xsmtpsib-`) for REST API

### MailerSend
1. Sign up at [MailerSend](https://www.mailersend.com/)
2. Go to API → API Keys
3. Create a new API key

## 🧪 Testing

### Test all providers:
```bash
node test-all-providers.js
```

### Test SendGrid only:
```bash
node test-email.js
```

## 🚀 Run the app

### Development mode:
```bash
npm run dev
```

### Production mode:
```bash
npm run build
npm start
```

The server runs at `http://localhost:3000`.

## 📡 API Endpoints

### Health & Info
```
GET /health                    - Health check including available providers
GET /                          - API documentation summary
GET /api/email/providers       - List available providers
```

### Sending Emails

#### Test Email
```
POST /api/email/test
Content-Type: application/json

# Send via a specific provider
{
  "to": "recipient@example.com",
  "from": "sender@example.com",
  "provider": "sendgrid"
}

# Send via all available providers
{
  "to": "recipient@example.com",
  "from": "sender@example.com"
}
```

#### Custom Email
```
POST /api/email/custom
Content-Type: application/json

{
  "to": "recipient@example.com",
  "from": "sender@example.com",
  "subject": "Email subject",
  "text": "Plain text content",
  "html": "<h1>HTML content</h1>",
  "provider": "brevo"  // Optional
}
```

#### Welcome Email
```
POST /api/email/welcome
Content-Type: application/json

{
  "to": "recipient@example.com",
  "from": "sender@example.com",
  "name": "Recipient Name",
  "provider": "mailersend"  // Optional
}
```

## 🏗️ Project Structure

```
src/
├── controllers/                 # HTTP request handlers
├── services/                    # Business logic & email provider services
│   ├── sendgrid.service.ts      # SendGrid service
│   ├── brevo.service.ts         # Brevo service
│   ├── mailersend.service.ts    # MailerSend service
│   └── email-manager.service.ts # Provider management
├── routes/                      # API routes
├── types/                       # TypeScript definitions
├── app.ts                       # Express app configuration
└── index.ts                     # Server entry point
```

## 📊 Response Format

### Success Response
```json
{
  "success": true,
  "message": "Email sent successfully via SendGrid",
  "messageId": "abc123",
  "provider": "SendGrid"
}
```

### Multi-Provider Response
```json
{
  "success": true,
  "message": "Test emails sent to 3 providers",
  "results": [
    {
      "success": true,
      "message": "Email sent successfully via SendGrid",
      "provider": "SendGrid"
    },
    {
      "success": true,
      "message": "Email sent successfully via Brevo",
      "provider": "Brevo"
    }
  ],
  "summary": {
    "total": 3,
    "successful": 2,
    "failed": 1
  }
}
```

## 🔧 Usage Examples

### cURL
```bash
# Send test email via SendGrid
curl -X POST http://localhost:3000/api/email/test \
  -H "Content-Type: application/json" \
  -d '{"to":"test@example.com","from":"sender@example.com","provider":"sendgrid"}'

# Send test email via all providers
curl -X POST http://localhost:3000/api/email/test \
  -H "Content-Type: application/json" \
  -d '{"to":"test@example.com","from":"sender@example.com"}'

# Send custom email via Brevo
curl -X POST http://localhost:3000/api/email/custom \
  -H "Content-Type: application/json" \
  -d '{"to":"test@example.com","from":"sender@example.com","subject":"Test","text":"Hello","provider":"brevo"}'
```

### Postman
1. Test Email
   - Method: `POST`
   - URL: `http://localhost:3000/api/email/test`
   - Body (raw JSON):
   ```json
   {
     "to": "your-email@example.com",
     "from": "sender@example.com",
     "provider": "sendgrid"
   }
   ```

2. Custom Email
   - Method: `POST`
   - URL: `http://localhost:3000/api/email/custom`
   - Body (raw JSON):
   ```json
   {
     "to": "your-email@example.com",
     "from": "sender@example.com",
     "subject": "Test Subject",
     "html": "<h1>Hello World</h1>"
   }
   ```

## 🚨 Troubleshooting

### "Provider not found"
- Ensure the provider API key is set in `.env`
- Check provider name (sendgrid, brevo, mailersend)

### "Unauthorized"
- Check if API key is valid and has send permissions
- Ensure sender email is verified on the provider
- For Brevo REST API, use `xkeysib-` API key, not `xsmtpsib-`

### Email not delivered
- Verify the sender domain/email with the provider
- Check recipient email format
- See logs for provider error details

## 📦 Dependencies

- `@sendgrid/mail`: SendGrid client
- `@getbrevo/brevo`: Brevo (Sendinblue) client
- `mailersend`: MailerSend client
- `express`: Web framework
- `dotenv`: Environment variables
- `typescript`: TypeScript compiler

## 📈 Monitoring

### Health Check
```bash
curl http://localhost:3000/health
```

### Providers Status
```bash
curl http://localhost:3000/api/email/providers
```

## 🔄 Migration from v1

If you were using the single-provider version:

1. Update `.env`:
   - Add `BREVO_API_KEY` and `MAILERSEND_API_KEY`
   - Keep `SENDGRID_API_KEY`

2. API changes:
   - Optional `provider` parameter on requests
   - Response includes `provider` field
   - New endpoint: `/api/email/providers`

3. Backward compatibility:
   - Old endpoints still work
   - If `provider` is omitted, the email is sent via all available providers

## 📄 License

MIT
