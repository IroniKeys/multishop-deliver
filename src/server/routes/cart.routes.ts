import express from 'express';
import { PrismaClient } from '@prisma/client';
import { body } from 'express-validator';
import { AppError, asyncHandler } from '../middleware/error.middleware';
import { authenticate } from '../middleware/auth.middleware';
import { PriceComparator } from '../utils/price-comparator.utils';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   GET /api/cart
 * @desc    Get user's cart
 * @access  Private
 */
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    // Get or create cart for user
    let cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                prices: {
                  where: { inStock: true },
                  include: {
                    store: {
                      select: {
                        id: true,
                        name: true,
                        logo: true,
                      },
                    },
                  },
                },
                promotions: {
                  where: {
                    isActive: true,
                    validFrom: { lte: new Date() },
                    validUntil: { gte: new Date() },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          userId: req.user!.id,
        },
        include: {
          items: {
            include: {
              product: {
                include: {
                  prices: {
                    where: { inStock: true },
                    include: {
                      store: {
                        select: {
                          id: true,
                          name: true,
                          logo: true,
                        },
                      },
                    },
                  },
                  promotions: {
                    where: {
                      isActive: true,
                      validFrom: { lte: new Date() },
                      validUntil: { gte: new Date() },
                    },
                  },
                },
              },
            },
          },
        },
      });
    }

    res.json({
      success: true,
      data: cart,
    });
  })
);

/**
 * @route   POST /api/cart/items
 * @desc    Add item to cart
 * @access  Private
 */
router.post(
  '/items',
  authenticate,
  [
    body('productId').notEmpty().withMessage('Product ID est requis'),
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('La quantité doit être au moins 1'),
    body('selectedStoreId').optional().isString(),
  ],
  asyncHandler(async (req, res) => {
    const { productId, quantity, selectedStoreId } = req.body;

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        prices: {
          where: { inStock: true },
        },
      },
    });

    if (!product) {
      throw new AppError('Produit non trouvé', 404);
    }

    if (product.prices.length === 0) {
      throw new AppError('Produit non disponible', 400);
    }

    // Get or create cart
    let cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId: req.user!.id },
      });
    }

    // Find best price if store not specified
    let storeId = selectedStoreId;
    let price = 0;

    if (selectedStoreId) {
      const selectedPrice = product.prices.find(
        (p) => p.storeId === selectedStoreId
      );
      if (!selectedPrice) {
        throw new AppError('Produit non disponible dans ce magasin', 400);
      }
      price = selectedPrice.price;
    } else {
      // Use price comparator to find best price
      const bestPriceData = await PriceComparator.findBestPrice(productId);
      if (!bestPriceData) {
        throw new AppError('Impossible de trouver le meilleur prix', 500);
      }
      storeId = bestPriceData.bestPrice.storeId;
      price = bestPriceData.finalPrice;
    }

    // Add or update cart item
    const cartItem = await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      create: {
        cartId: cart.id,
        productId,
        quantity,
        selectedStoreId: storeId,
        priceAtAdd: price,
      },
      update: {
        quantity: { increment: quantity },
        selectedStoreId: storeId,
        priceAtAdd: price,
      },
      include: {
        product: true,
      },
    });

    // Mark cart as not optimized
    await prisma.cart.update({
      where: { id: cart.id },
      data: { isOptimized: false },
    });

    res.json({
      success: true,
      message: 'Produit ajouté au panier',
      data: cartItem,
    });
  })
);

/**
 * @route   PUT /api/cart/items/:productId
 * @desc    Update cart item quantity
 * @access  Private
 */
router.put(
  '/items/:productId',
  authenticate,
  [
    body('quantity')
      .isInt({ min: 0 })
      .withMessage('La quantité doit être au moins 0'),
  ],
  asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    const cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
    });

    if (!cart) {
      throw new AppError('Panier non trouvé', 404);
    }

    if (quantity === 0) {
      // Remove item
      await prisma.cartItem.delete({
        where: {
          cartId_productId: {
            cartId: cart.id,
            productId,
          },
        },
      });

      return res.json({
        success: true,
        message: 'Produit retiré du panier',
      });
    }

    // Update quantity
    const cartItem = await prisma.cartItem.update({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      data: { quantity },
      include: {
        product: true,
      },
    });

    // Mark cart as not optimized
    await prisma.cart.update({
      where: { id: cart.id },
      data: { isOptimized: false },
    });

    res.json({
      success: true,
      message: 'Quantité mise à jour',
      data: cartItem,
    });
  })
);

/**
 * @route   DELETE /api/cart/items/:productId
 * @desc    Remove item from cart
 * @access  Private
 */
router.delete(
  '/items/:productId',
  authenticate,
  asyncHandler(async (req, res) => {
    const { productId } = req.params;

    const cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
    });

    if (!cart) {
      throw new AppError('Panier non trouvé', 404);
    }

    await prisma.cartItem.delete({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
    });

    res.json({
      success: true,
      message: 'Produit retiré du panier',
    });
  })
);

/**
 * @route   POST /api/cart/optimize
 * @desc    Optimize cart to minimize cost
 * @access  Private
 */
router.post(
  '/optimize',
  authenticate,
  asyncHandler(async (req, res) => {
    const cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
      include: {
        items: true,
      },
    });

    if (!cart || cart.items.length === 0) {
      throw new AppError('Panier vide', 400);
    }

    // Get user preferences
    const userPreferences = await prisma.userPreference.findUnique({
      where: { userId: req.user!.id },
    });

    // Optimize cart
    const optimization = await PriceComparator.optimizeCart(
      cart.items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      userPreferences
        ? {
            maxStores: userPreferences.maxStores,
            preferredBrands: userPreferences.preferredBrands,
            isBio: userPreferences.isBio,
            isVegan: userPreferences.isVegan,
            isLocal: userPreferences.isLocal,
          }
        : undefined
    );

    // Update cart items with optimized stores
    for (const optimizedItem of optimization.items) {
      await prisma.cartItem.update({
        where: {
          cartId_productId: {
            cartId: cart.id,
            productId: optimizedItem.productId,
          },
        },
        data: {
          selectedStoreId: optimizedItem.selectedStoreId,
          priceAtAdd: optimizedItem.price,
        },
      });
    }

    // Mark cart as optimized
    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        isOptimized: true,
        totalSavings: optimization.totalSavings,
      },
    });

    res.json({
      success: true,
      message: 'Panier optimisé avec succès',
      data: {
        optimization,
        savingsMessage: `Vous économisez ${optimization.totalSavings.toFixed(
          2
        )}€ grâce à MultiShop Deliver !`,
      },
    });
  })
);

/**
 * @route   POST /api/cart/clear
 * @desc    Clear cart
 * @access  Private
 */
router.post(
  '/clear',
  authenticate,
  asyncHandler(async (req, res) => {
    const cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
    });

    if (!cart) {
      throw new AppError('Panier non trouvé', 404);
    }

    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    await prisma.cart.update({
      where: { id: cart.id },
      data: {
        isOptimized: false,
        totalSavings: 0,
      },
    });

    res.json({
      success: true,
      message: 'Panier vidé',
    });
  })
);

/**
 * @route   GET /api/cart/summary
 * @desc    Get cart summary with pricing
 * @access  Private
 */
router.get(
  '/summary',
  authenticate,
  asyncHandler(async (req, res) => {
    const cart = await prisma.cart.findFirst({
      where: { userId: req.user!.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                prices: {
                  where: { inStock: true },
                  include: {
                    store: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return res.json({
        success: true,
        data: {
          items: [],
          subtotal: 0,
          totalSavings: 0,
          numberOfStores: 0,
          storeDistribution: {},
        },
      });
    }

    // Calculate summary
    let subtotal = 0;
    let totalSavings = 0;
    const storeDistribution: Record<string, { name: string; count: number }> = {};

    for (const item of cart.items) {
      const itemTotal = item.priceAtAdd * item.quantity;
      subtotal += itemTotal;

      // Calculate savings
      const allPrices = item.product.prices;
      if (allPrices.length > 0) {
        const maxPrice = Math.max(...allPrices.map((p) => p.price));
        const savings = (maxPrice - item.priceAtAdd) * item.quantity;
        totalSavings += savings;
      }

      // Store distribution
      if (item.selectedStoreId) {
        const store = item.product.prices.find(
          (p) => p.storeId === item.selectedStoreId
        )?.store;

        if (store) {
          if (!storeDistribution[store.id]) {
            storeDistribution[store.id] = { name: store.name, count: 0 };
          }
          storeDistribution[store.id].count++;
        }
      }
    }

    res.json({
      success: true,
      data: {
        items: cart.items,
        subtotal: parseFloat(subtotal.toFixed(2)),
        totalSavings: parseFloat(totalSavings.toFixed(2)),
        numberOfStores: Object.keys(storeDistribution).length,
        storeDistribution,
        isOptimized: cart.isOptimized,
      },
    });
  })
);

export default router;
