import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const requestLogger = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const start = Date.now();

  // Log request
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);

  // Continue to next middleware
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`
    );
  });

  next();
};

// Activity logger for important actions
export const logActivity = async (
  userId: string | null,
  action: string,
  entity?: string,
  entityId?: string,
  details?: any,
  req?: Request
) => {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        action,
        entity,
        entityId,
        details,
        ipAddress: req?.ip || req?.headers['x-forwarded-for'] as string || null,
        userAgent: req?.headers['user-agent'] || null,
      },
    });
  } catch (error) {
    console.error('Failed to log activity:', error);
  }
};
