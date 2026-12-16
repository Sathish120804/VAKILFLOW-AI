export const env = {
  PORT: Number(process.env.PORT ?? 5000),
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  MONGO_URI: process.env.MONGO_URI ?? 'mongodb://localhost:27017/vakilflow_dev',
  JWT_SECRET: process.env.JWT_SECRET ?? 'replace-in-phase-2',
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
} as const;
