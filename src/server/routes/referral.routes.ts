import express from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/error.middleware';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   GET /api/referrals
 * @desc    Get user's referrals
 * @access  Private
 */
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    const referrals = await prisma.referral.findMany({
      where: { referrerId: req.user!.id },
      include: {
        referred: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            createdAt: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: referrals,
    });
  })
);

/**
 * @route   GET /api/referrals/stats
 * @desc    Get referral statistics
 * @access  Private
 */
router.get(
  '/stats',
  authenticate,
  asyncHandler(async (req, res) => {
    const totalReferrals = await prisma.referral.count({
      where: { referrerId: req.user!.id },
    });

    const redeemedReferrals = await prisma.referral.count({
      where: { referrerId: req.user!.id, isRedeemed: true },
    });

    const totalCredits = await prisma.referral.aggregate({
      where: { referrerId: req.user!.id, isRedeemed: true },
      _sum: { creditAmount: true },
    });

    res.json({
      success: true,
      data: {
        totalReferrals,
        redeemedReferrals,
        pendingReferrals: totalReferrals - redeemedReferrals,
        totalCreditsEarned: totalCredits._sum.creditAmount || 0,
      },
    });
  })
);

export default router;
