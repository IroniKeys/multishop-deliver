import express from 'express';
import { PrismaClient } from '@prisma/client';
import { body, validationResult } from 'express-validator';
import { AuthUtils } from '../utils/auth.utils';
import { AppError, asyncHandler } from '../middleware/error.middleware';
import { authenticate } from '../middleware/auth.middleware';
import { logActivity } from '../middleware/logger.middleware';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Email invalide'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Le mot de passe doit contenir au moins 8 caractères'),
    body('firstName').notEmpty().withMessage('Le prénom est requis'),
    body('lastName').notEmpty().withMessage('Le nom est requis'),
    body('phone').notEmpty().withMessage('Le téléphone est requis'),
  ],
  asyncHandler(async (req, res) => {
    // Validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(
        errors
          .array()
          .map((e) => e.msg)
          .join(', '),
        400
      );
    }

    const { email, password, firstName, lastName, phone, referralCode } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new AppError('Un utilisateur avec cet email existe déjà', 400);
    }

    // Hash password
    const hashedPassword = await AuthUtils.hashPassword(password);

    // Generate unique referral code
    const userReferralCode = AuthUtils.generateReferralCode(
      firstName,
      lastName
    );

    // Create user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        referralCode: userReferralCode,
        referredBy: referralCode || null,
        preferences: {
          create: {}, // Create default preferences
        },
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
        referralCode: true,
      },
    });

    // If referred by someone, create referral record
    if (referralCode) {
      const referrer = await prisma.user.findUnique({
        where: { referralCode },
      });

      if (referrer) {
        await prisma.referral.create({
          data: {
            referrerId: referrer.id,
            referredId: user.id,
            creditAmount: parseFloat(process.env.REFERRAL_CREDIT_AMOUNT || '5'),
          },
        });

        // Add credits to both users
        await prisma.user.update({
          where: { id: referrer.id },
          data: {
            credits: {
              increment: parseFloat(process.env.REFERRAL_CREDIT_AMOUNT || '5'),
            },
          },
        });

        await prisma.user.update({
          where: { id: user.id },
          data: {
            credits: {
              increment: parseFloat(process.env.REFERRAL_CREDIT_AMOUNT || '5'),
            },
          },
        });
      }
    }

    // Generate JWT token
    const token = AuthUtils.generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    // Log activity
    await logActivity(user.id, 'USER_REGISTERED', 'User', user.id, {
      referredBy: referralCode,
    });

    res.status(201).json({
      success: true,
      message: 'Inscription réussie',
      data: {
        user,
        token,
      },
    });
  })
);

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email invalide'),
    body('password').notEmpty().withMessage('Le mot de passe est requis'),
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(
        errors
          .array()
          .map((e) => e.msg)
          .join(', '),
        400
      );
    }

    const { email, password } = req.body;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        password: true,
        firstName: true,
        lastName: true,
        role: true,
        status: true,
        isPremium: true,
        premiumUntil: true,
        credits: true,
      },
    });

    if (!user) {
      throw new AppError('Email ou mot de passe incorrect', 401);
    }

    // Check if account is active
    if (user.status !== 'ACTIVE') {
      throw new AppError('Votre compte est suspendu ou inactif', 403);
    }

    // Verify password
    const isPasswordValid = await AuthUtils.comparePassword(
      password,
      user.password
    );

    if (!isPasswordValid) {
      throw new AppError('Email ou mot de passe incorrect', 401);
    }

    // Generate token
    const token = AuthUtils.generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    // Log activity
    await logActivity(user.id, 'USER_LOGIN', 'User', user.id, null, req);

    res.json({
      success: true,
      message: 'Connexion réussie',
      data: {
        user: userWithoutPassword,
        token,
      },
    });
  })
);

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
router.get(
  '/me',
  authenticate,
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
        status: true,
        address: true,
        city: true,
        postalCode: true,
        deliveryInstructions: true,
        isPremium: true,
        premiumUntil: true,
        credits: true,
        referralCode: true,
        preferences: true,
        shopperProfile: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new AppError('Utilisateur non trouvé', 404);
    }

    res.json({
      success: true,
      data: user,
    });
  })
);

/**
 * @route   PUT /api/auth/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put(
  '/profile',
  authenticate,
  asyncHandler(async (req, res) => {
    const {
      firstName,
      lastName,
      phone,
      address,
      city,
      postalCode,
      latitude,
      longitude,
      deliveryInstructions,
    } = req.body;

    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: {
        firstName,
        lastName,
        phone,
        address,
        city,
        postalCode,
        latitude,
        longitude,
        deliveryInstructions,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        address: true,
        city: true,
        postalCode: true,
        deliveryInstructions: true,
      },
    });

    await logActivity(
      req.user!.id,
      'PROFILE_UPDATED',
      'User',
      req.user!.id,
      null,
      req
    );

    res.json({
      success: true,
      message: 'Profil mis à jour avec succès',
      data: user,
    });
  })
);

/**
 * @route   PUT /api/auth/password
 * @desc    Change password
 * @access  Private
 */
router.put(
  '/password',
  authenticate,
  [
    body('currentPassword')
      .notEmpty()
      .withMessage('Le mot de passe actuel est requis'),
    body('newPassword')
      .isLength({ min: 8 })
      .withMessage('Le nouveau mot de passe doit contenir au moins 8 caractères'),
  ],
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new AppError(
        errors
          .array()
          .map((e) => e.msg)
          .join(', '),
        400
      );
    }

    const { currentPassword, newPassword } = req.body;

    // Get user with password
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { id: true, password: true },
    });

    if (!user) {
      throw new AppError('Utilisateur non trouvé', 404);
    }

    // Verify current password
    const isPasswordValid = await AuthUtils.comparePassword(
      currentPassword,
      user.password
    );

    if (!isPasswordValid) {
      throw new AppError('Mot de passe actuel incorrect', 401);
    }

    // Hash new password
    const hashedPassword = await AuthUtils.hashPassword(newPassword);

    // Update password
    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    await logActivity(
      req.user!.id,
      'PASSWORD_CHANGED',
      'User',
      req.user!.id,
      null,
      req
    );

    res.json({
      success: true,
      message: 'Mot de passe modifié avec succès',
    });
  })
);

export default router;
