import express from 'express';
import { PrismaClient } from '@prisma/client';
import { asyncHandler } from '../middleware/error.middleware';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   GET /api/deliveries
 * @desc    Get deliveries for shopper
 * @access  Private (Shopper/Driver)
 */
router.get(
  '/',
  authenticate,
  authorize('SHOPPER', 'DRIVER', 'ADMIN'),
  asyncHandler(async (req, res) => {
    const deliveries = await prisma.delivery.findMany({
      where: { shopperId: req.user!.id },
      include: {
        order: {
          include: {
            items: {
              include: {
                product: true,
              },
            },
          },
        },
        route: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: deliveries,
    });
  })
);

/**
 * @route   GET /api/deliveries/available
 * @desc    Get available deliveries for shoppers
 * @access  Private (Shopper/Driver)
 */
router.get(
  '/available',
  authenticate,
  authorize('SHOPPER', 'DRIVER'),
  asyncHandler(async (req, res) => {
    // Get available deliveries (not assigned)
    const availableDeliveries = await prisma.delivery.findMany({
      where: {
        shopperId: null,
        status: 'PENDING',
      },
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            deliveryAddress: true,
            deliveryCity: true,
            deliveryTimeSlot: true,
            deliveryDate: true,
            numberOfStores: true,
            storeNames: true,
            items: {
              select: {
                id: true,
                quantity: true,
                storeName: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });

    res.json({
      success: true,
      data: availableDeliveries,
    });
  })
);

/**
 * @route   POST /api/deliveries/:id/accept
 * @desc    Accept a delivery mission
 * @access  Private (Shopper/Driver)
 */
router.post(
  '/:id/accept',
  authenticate,
  authorize('SHOPPER', 'DRIVER'),
  asyncHandler(async (req, res) => {
    const delivery = await prisma.delivery.update({
      where: { id: req.params.id },
      data: {
        shopperId: req.user!.id,
        status: 'ASSIGNED',
        assignedAt: new Date(),
      },
      include: {
        order: {
          include: {
            items: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });

    // Update order status
    await prisma.order.update({
      where: { id: delivery.orderId },
      data: { status: 'ASSIGNED' },
    });

    res.json({
      success: true,
      message: 'Mission acceptée',
      data: delivery,
    });
  })
);

/**
 * @route   PUT /api/deliveries/:id/status
 * @desc    Update delivery status
 * @access  Private (Shopper/Driver)
 */
router.put(
  '/:id/status',
  authenticate,
  authorize('SHOPPER', 'DRIVER', 'ADMIN'),
  asyncHandler(async (req, res) => {
    const { status } = req.body;

    const delivery = await prisma.delivery.update({
      where: { id: req.params.id },
      data: { status },
    });

    res.json({
      success: true,
      message: 'Statut mis à jour',
      data: delivery,
    });
  })
);

export default router;
