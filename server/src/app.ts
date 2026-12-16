import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(express.json({ limit: '10mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'vakilflow-ai-server', phase: 1 });
  });

  // Phase 2 module routers will mount here:
  // /api/v1/auth, /api/v1/tenants, /api/v1/users, /api/v1/cases,
  // /api/v1/clients, /api/v1/hearings, /api/v1/documents,
  // /api/v1/tasks, /api/v1/finance, /api/v1/notifications, /api/v1/ai

  return app;
}
