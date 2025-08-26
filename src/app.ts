import express from 'express';
import dotenv from 'dotenv';
import { createEmailRoutes } from './routes/email.routes';
import { EmailController } from './controllers/email.controller';
import { EmailManagerService } from './services/email-manager.service';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Initialize Email Manager Service
const emailManager = new EmailManagerService();
const emailController = new EmailController(emailManager);

// Routes
app.use('/api/email', createEmailRoutes(emailController));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Multi-Provider Email Service',
    availableProviders: emailManager.getAvailableProviders()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Multi-Provider Email Service API',
    version: '2.0.0',
    availableProviders: emailManager.getAvailableProviders(),
    endpoints: {
      health: '/health',
      providers: '/api/email/providers',
      testEmail: '/api/email/test',
      customEmail: '/api/email/custom',
      welcomeEmail: '/api/email/welcome'
    },
    usage: {
      testEmail: 'POST /api/email/test with {to, from, provider?}',
      customEmail: 'POST /api/email/custom with {to, from, subject, text?, html?, provider?}',
      welcomeEmail: 'POST /api/email/welcome with {to, from, name, provider?}'
    }
  });
});

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

export { app, PORT };
