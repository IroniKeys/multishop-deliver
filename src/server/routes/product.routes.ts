import express from 'express';
import { PrismaClient, ProductCategory } from '@prisma/client';
import { query, param } from 'express-validator';
import { AppError, asyncHandler } from '../middleware/error.middleware';
import { optionalAuth, authenticate } from '../middleware/auth.middleware';
import { PriceComparator } from '../utils/price-comparator.utils';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   GET /api/products
 * @desc    Get all products with filters
 * @access  Public
 */
router.get(
  '/',
  [
    query('category').optional().isString(),
    query('search').optional().isString(),
    query('isBio').optional().isBoolean(),
    query('isVegan').optional().isBoolean(),
    query('isVegetarian').optional().isBoolean(),
    query('isGlutenFree').optional().isBoolean(),
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  ],
  optionalAuth,
  asyncHandler(async (req, res) => {
    const {
      category,
      search,
      isBio,
      isVegan,
      isVegetarian,
      isGlutenFree,
      page = 1,
      limit = 20,
    } = req.query;

    // Build where clause
    const where: any = {
      isActive: true,
    };

    if (category) {
      where.category = category;
    }

    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { brand: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    if (isBio === 'true') where.isBio = true;
    if (isVegan === 'true') where.isVegan = true;
    if (isVegetarian === 'true') where.isVegetarian = true;
    if (isGlutenFree === 'true') where.isGlutenFree = true;

    // Get total count
    const total = await prisma.product.count({ where });

    // Get products
    const products = await prisma.product.findMany({
      where,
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
          include: {
            store: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
      orderBy: { name: 'asc' },
    });

    // Enrich with best price info
    const enrichedProducts = products.map((product) => {
      if (product.prices.length === 0) {
        return {
          ...product,
          bestPrice: null,
          savings: 0,
        };
      }

      // Calculate prices with promotions
      const pricesWithPromo = product.prices.map((price) => {
        const promo = product.promotions.find((p) => p.storeId === price.storeId);
        let finalPrice = price.price;

        if (promo) {
          if (promo.discountType === 'PERCENTAGE') {
            finalPrice = price.price * (1 - promo.discountValue / 100);
          } else if (promo.discountType === 'FIXED') {
            finalPrice = price.price - promo.discountValue;
          }
        }

        return { ...price, finalPrice, promotion: promo };
      });

      const bestPrice = pricesWithPromo.reduce((min, curr) =>
        curr.finalPrice < min.finalPrice ? curr : min
      );

      const highestPrice = Math.max(...pricesWithPromo.map((p) => p.finalPrice));
      const savings = highestPrice - bestPrice.finalPrice;

      return {
        ...product,
        bestPrice,
        savings: parseFloat(savings.toFixed(2)),
      };
    });

    res.json({
      success: true,
      data: {
        products: enrichedProducts,
        pagination: {
          page: Number(page),
          limit: Number(limit),
          total,
          pages: Math.ceil(total / Number(limit)),
        },
      },
    });
  })
);

/**
 * @route   GET /api/products/categories
 * @desc    Get all product categories
 * @access  Public
 */
router.get('/categories', (_req, res) => {
  const categories = Object.values(ProductCategory).map((cat) => ({
    value: cat,
    label: cat.replace(/_/g, ' '),
  }));

  res.json({
    success: true,
    data: categories,
  });
});

/**
 * @route   GET /api/products/:id
 * @desc    Get single product with price comparison
 * @access  Public
 */
router.get(
  '/:id',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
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
          orderBy: { price: 'asc' },
        },
        promotions: {
          where: {
            isActive: true,
            validFrom: { lte: new Date() },
            validUntil: { gte: new Date() },
          },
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
      },
    });

    if (!product) {
      throw new AppError('Produit non trouvé', 404);
    }

    // Get best price with comparator
    const bestPriceData = await PriceComparator.findBestPrice(id);

    // Check if user favorited this product
    let isFavorite = false;
    if (req.user) {
      const favorite = await prisma.favoriteProduct.findUnique({
        where: {
          userId_productId: {
            userId: req.user.id,
            productId: id,
          },
        },
      });
      isFavorite = !!favorite;
    }

    res.json({
      success: true,
      data: {
        ...product,
        ...bestPriceData,
        isFavorite,
      },
    });
  })
);

/**
 * @route   GET /api/products/:id/price-history
 * @desc    Get price history for a product
 * @access  Public
 */
router.get(
  '/:id/price-history',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { storeId, days = 30 } = req.query;

    const where: any = {
      productId: id,
      recordedAt: {
        gte: new Date(Date.now() - Number(days) * 24 * 60 * 60 * 1000),
      },
    };

    if (storeId) {
      where.storeId = storeId;
    }

    const history = await prisma.priceHistory.findMany({
      where,
      orderBy: { recordedAt: 'asc' },
    });

    res.json({
      success: true,
      data: history,
    });
  })
);

/**
 * @route   POST /api/products/:id/favorite
 * @desc    Add product to favorites
 * @access  Private
 */
router.post(
  '/:id/favorite',
  authenticate,
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    // Check if product exists
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new AppError('Produit non trouvé', 404);
    }

    // Add to favorites (or do nothing if already exists)
    await prisma.favoriteProduct.upsert({
      where: {
        userId_productId: {
          userId: req.user!.id,
          productId: id,
        },
      },
      create: {
        userId: req.user!.id,
        productId: id,
      },
      update: {},
    });

    res.json({
      success: true,
      message: 'Produit ajouté aux favoris',
    });
  })
);

/**
 * @route   DELETE /api/products/:id/favorite
 * @desc    Remove product from favorites
 * @access  Private
 */
router.delete(
  '/:id/favorite',
  authenticate,
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    await prisma.favoriteProduct.deleteMany({
      where: {
        userId: req.user!.id,
        productId: id,
      },
    });

    res.json({
      success: true,
      message: 'Produit retiré des favoris',
    });
  })
);

/**
 * @route   GET /api/products/favorites/list
 * @desc    Get user's favorite products
 * @access  Private
 */
router.get(
  '/favorites/list',
  authenticate,
  asyncHandler(async (req, res) => {
    const favorites = await prisma.favoriteProduct.findMany({
      where: { userId: req.user!.id },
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
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: favorites.map((f) => f.product),
    });
  })
);

/**
 * @route   GET /api/products/promotions/alerts
 * @desc    Get promotion alerts for user's favorite products
 * @access  Private
 */
router.get(
  '/promotions/alerts',
  authenticate,
  asyncHandler(async (req, res) => {
    const alerts = await PriceComparator.getPromotionAlerts(req.user!.id);

    res.json({
      success: true,
      data: alerts,
    });
  })
);

export default router;
