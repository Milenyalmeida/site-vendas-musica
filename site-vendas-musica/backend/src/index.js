import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/database.js';
import './models/index.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import webhookRoutes from './routes/webhooks.js';
import subscriptionRoutes from './routes/subscriptions.js';

dotenv.config();

const app = express();

const corsOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: corsOrigins.length === 1 ? corsOrigins[0] : corsOrigins,
    credentials: false
  })
);
app.disable('x-powered-by');

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});

app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);
app.use('/subscriptions', subscriptionRoutes);
app.use('/webhooks', webhookRoutes);

app.use((req, res) => {
  return res.status(404).json({ error: 'Route not found' });
});

app.use((error, _req, res, _next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Payload too large' });
  }

  if (error instanceof SyntaxError && error?.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  console.error('Unhandled API error:', error);
  return res.status(500).json({ error: 'Internal server error' });
});

const start = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    await sequelize.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS \"subscriptionPlan\" VARCHAR(255) NOT NULL DEFAULT 'none';");
    await sequelize.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS \"subscriptionCycle\" VARCHAR(255) NOT NULL DEFAULT 'monthly';");
    await sequelize.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS \"subscriptionStatus\" VARCHAR(255) NOT NULL DEFAULT 'inactive';");
    await sequelize.query('ALTER TABLE users ADD COLUMN IF NOT EXISTS "subscriptionStartedAt" TIMESTAMP WITH TIME ZONE NULL;');

    const port = Number(process.env.PORT || 4000);
    app.listen(port, () => {
      console.log(`API running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start API:', error);
    process.exit(1);
  }
};

start();
