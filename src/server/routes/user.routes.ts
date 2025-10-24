import express from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/error.middleware';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   GET /api/users/preferences
 * @desc    Get user preferences
 * @access  Private
 */
router.get(
  '/preferences',
  authenticate,
  asyncHandler(async (req, res) => {
    const preferences = await prisma.userPreference.findUnique({
      where: { userId: req.user!.id },
    });

    res.json({
      success: true,
      data: preferences,
    });
  })
);

/**
 * @route   PUT /api/users/preferences
 * @desc    Update user preferences
 * @access  Private
 */
router.put(
  '/preferences',
  authenticate,
  asyncHandler(async (req, res) => {
    const preferences = await prisma.userPreference.upsert({
      where: { userId: req.user!.id },
      create: {
        userId: req.user!.id,
        ...req.body,
      },
      update: req.body,
    });

    res.json({
      success: true,
      message: 'Préférences mises à jour',
      data: preferences,
    });
  })
);

export default router;
