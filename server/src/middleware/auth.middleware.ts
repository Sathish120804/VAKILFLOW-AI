import type { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    tenantId: string;
    role: 'owner' | 'senior_advocate' | 'associate_advocate' | 'junior_advocate' | 'clerk' | 'read_only';
  };
}

/**
 * Phase 2 JWT authentication middleware placeholder.
 * Will verify Bearer tokens and attach tenant-scoped user context.
 */
export function requireAuth(_req: AuthenticatedRequest, res: Response, _next: NextFunction): void {
  res.status(501).json({
    success: false,
    message: 'Phase 2 backend authentication is not yet enabled.',
  });
}
