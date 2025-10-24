import express from 'express';
import { PrismaClient, OrderStatus } from '@prisma/client';
import { body } from 'express-validator';
import { AppError, asyncHandler } from '../middleware/error.middleware';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { FeeCalculator } from '../utils/fee-calculator.utils';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   POST /api/orders
 * @desc    Create a new order from cart
 * @access  Private
 */
router.post(
  '/',
  authenticate,
  [
    body('deliveryAddress').notEmpty(),
    body('deliveryCity').notEmpty(),
    body('deliveryPostalCode').notEmpty(),
    body('deliveryLatitude').isFloat(),
    body('deliveryLongitude').isFloat(),
    body('deliveryTimeSlot').notEmpty(),
    body('deliveryDate').isISO8601(),
  ],
  asyncHandler(async (req, res) => {
    const {
      deliveryAddress,
      deliveryCity,
      deliveryPostalCode,
      deliveryLatitude,
      deliveryLongitude,
      deliveryInstructions,
      deliveryTimeSlot,
      deliveryDate,
      allowSubstitutions = true,
      allowPromoSubstitutions = true,
    } = req.body;

    // Get user's cart
    const cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                prices: {
                  where: { inStock: true },
                  include: { store: true },
                },
              },
            },
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      throw new AppError('Panier vide', 400);
    }

    // Calculate costs
    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.priceAtAdd * item.quantity,
      0
    );

    const storeIds = new Set(cart.items.map((item) => item.selectedStoreId!));
    const numberOfStores = storeIds.size;
    const storeNames = Array.from(
      new Set(
        cart.items.map(
          (item) =>
            item.product.prices.find((p) => p.storeId === item.selectedStoreId)
              ?.store.name || ''
        )
      )
    );

    // Get user premium status
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { isPremium: true, credits: true },
    });

    const fees = FeeCalculator.calculateOrderFees(
      subtotal,
      numberOfStores,
      user?.isPremium || false
    );

    // Apply credits if available
    let finalFees = fees;
    if (user && user.credits > 0) {
      finalFees = FeeCalculator.applyReferralCredit(fees, user.credits);
    }

    // Create order
    const orderNumber = `MSD-${Date.now()}-${uuidv4().substring(0, 8).toUpperCase()}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: req.user!.id,
        subtotal: finalFees.subtotal,
        deliveryFee: finalFees.deliveryFee,
        serviceFee: finalFees.serviceFee,
        multiStoreFee: finalFees.multiStoreFee,
        discount: finalFees.discount,
        total: finalFees.total,
        totalSavings: cart.totalSavings,
        securityDeposit: finalFees.securityDeposit,
        deliveryAddress,
        deliveryCity,
        deliveryPostalCode,
        deliveryLatitude,
        deliveryLongitude,
        deliveryInstructions,
        deliveryTimeSlot,
        deliveryDate: new Date(deliveryDate),
        allowSubstitutions,
        allowPromoSubstitutions,
        numberOfStores,
        storeNames,
        status: OrderStatus.PENDING_PAYMENT,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            storeId: item.selectedStoreId!,
            storeName:
              item.product.prices.find((p) => p.storeId === item.selectedStoreId)
                ?.store.name || '',
            unitPrice: item.priceAtAdd,
            totalPrice: item.priceAtAdd * item.quantity,
            originalPrice: Math.max(...item.product.prices.map((p) => p.price)),
            savings:
              (Math.max(...item.product.prices.map((p) => p.price)) -
                item.priceAtAdd) *
              item.quantity,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    // Clear cart
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    res.status(201).json({
      success: true,
      message: 'Commande créée avec succès',
      data: order,
    });
  })
);

/**
 * @route   GET /api/orders
 * @desc    Get user's orders
 * @access  Private
 */
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    const orders = await prisma.order.findMany({
      where: { userId: req.user!.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        delivery: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: orders,
    });
  })
);

/**
 * @route   GET /api/orders/:id
 * @desc    Get single order
 * @access  Private
 */
router.get(
  '/:id',
  authenticate,
  asyncHandler(async (req, res) => {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        delivery: {
          include: {
            shopper: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                phone: true,
                shopperProfile: true,
              },
            },
            route: true,
          },
        },
      },
    });

    if (!order) {
      throw new AppError('Commande non trouvée', 404);
    }

    // Check authorization
    if (order.userId !== req.user!.id && req.user!.role !== 'ADMIN') {
      throw new AppError('Non autorisé', 403);
    }

    res.json({
      success: true,
      data: order,
    });
  })
);

/**
 * @route   POST /api/orders/:id/cancel
 * @desc    Cancel an order
 * @access  Private
 */
router.post(
  '/:id/cancel',
  authenticate,
  asyncHandler(async (req, res) => {
    const { reason } = req.body;

    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
    });

    if (!order) {
      throw new AppError('Commande non trouvée', 404);
    }

    if (order.userId !== req.user!.id) {
      throw new AppError('Non autorisé', 403);
    }

    if (!['PENDING_PAYMENT', 'PAID', 'ASSIGNED'].includes(order.status)) {
      throw new AppError('Cette commande ne peut plus être annulée', 400);
    }

    await prisma.order.update({
      where: { id: order.id },
      data: {
        status: OrderStatus.CANCELLED,
        cancelledAt: new Date(),
        cancelReason: reason,
      },
    });

    res.json({
      success: true,
      message: 'Commande annulée',
    });
  })
);

export default router;
