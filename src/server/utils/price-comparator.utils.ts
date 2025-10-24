import { PrismaClient, Product, ProductPrice, Promotion } from '@prisma/client';

const prisma = new PrismaClient();

export interface ProductWithBestPrice {
  product: Product;
  bestPrice: ProductPrice & {
    store: {
      id: string;
      name: string;
      logo: string;
    };
  };
  allPrices: Array<
    ProductPrice & {
      store: {
        id: string;
        name: string;
        logo: string;
      };
    }
  >;
  savings: number; // vs most expensive
  promotion?: Promotion;
  finalPrice: number; // after promotion
}

export interface CartOptimization {
  items: Array<{
    productId: string;
    quantity: number;
    selectedStoreId: string;
    storeName: string;
    price: number;
    originalPrice: number;
    savings: number;
    hasPromotion: boolean;
    promotionDetails?: string;
  }>;
  totalCost: number;
  totalSavings: number;
  storeDistribution: Record<string, number>; // storeId -> number of items
  numberOfStores: number;
}

export class PriceComparator {
  /**
   * Find best price for a product across all stores
   */
  static async findBestPrice(
    productId: string,
    userLocation?: { latitude: number; longitude: number }
  ): Promise<ProductWithBestPrice | null> {
    const product = await prisma.product.findUnique({
      where: { id: productId },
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
    });

    if (!product || product.prices.length === 0) {
      return null;
    }

    // Calculate effective prices with promotions
    const pricesWithPromotions = product.prices.map((price) => {
      const promo = product.promotions?.find((p) => p.storeId === price.storeId);
      let finalPrice = price.price;

      if (promo) {
        if (promo.discountType === 'PERCENTAGE') {
          finalPrice = price.price * (1 - promo.discountValue / 100);
        } else if (promo.discountType === 'FIXED') {
          finalPrice = price.price - promo.discountValue;
        }
      }

      return {
        ...price,
        finalPrice,
        promotion: promo,
      };
    });

    // Find best price
    const bestPriceObj = pricesWithPromotions.reduce((min, current) =>
      current.finalPrice < min.finalPrice ? current : min
    );

    const mostExpensivePrice = Math.max(
      ...pricesWithPromotions.map((p) => p.finalPrice)
    );
    const savings = mostExpensivePrice - bestPriceObj.finalPrice;

    return {
      product,
      bestPrice: bestPriceObj,
      allPrices: product.prices,
      savings,
      promotion: bestPriceObj.promotion,
      finalPrice: bestPriceObj.finalPrice,
    };
  }

  /**
   * Optimize entire cart to minimize cost
   */
  static async optimizeCart(
    cartItems: Array<{ productId: string; quantity: number }>,
    userPreferences?: {
      maxStores?: number;
      preferredBrands?: string[];
      isBio?: boolean;
      isVegan?: boolean;
      isLocal?: boolean;
    }
  ): Promise<CartOptimization> {
    const optimizedItems: CartOptimization['items'] = [];
    let totalCost = 0;
    let totalSavings = 0;
    const storeDistribution: Record<string, number> = {};

    for (const item of cartItems) {
      const bestPriceData = await this.findBestPrice(item.productId);

      if (!bestPriceData) {
        continue; // Skip if product not available
      }

      // Apply user preferences
      let selectedPrice = bestPriceData.bestPrice;

      // Filter by preferences if needed
      if (userPreferences) {
        const { isBio, isVegan, isLocal, preferredBrands } = userPreferences;

        // Check product matches preferences
        if (
          (isBio && !bestPriceData.product.isBio) ||
          (isVegan && !bestPriceData.product.isVegan) ||
          (isLocal && !bestPriceData.product.isLocal) ||
          (preferredBrands &&
            preferredBrands.length > 0 &&
            !preferredBrands.includes(bestPriceData.product.brand || ''))
        ) {
          // Try to find alternative that matches preferences
          const alternativePrice = bestPriceData.allPrices.find((p) => {
            const product = bestPriceData.product;
            return (
              (!isBio || product.isBio) &&
              (!isVegan || product.isVegan) &&
              (!isLocal || product.isLocal) &&
              (!preferredBrands ||
                preferredBrands.length === 0 ||
                preferredBrands.includes(product.brand || ''))
            );
          });

          if (alternativePrice) {
            selectedPrice = alternativePrice;
          }
        }
      }

      const itemTotal = selectedPrice.price * item.quantity;
      const originalPrice = Math.max(
        ...bestPriceData.allPrices.map((p) => p.price)
      );
      const itemSavings = (originalPrice - selectedPrice.price) * item.quantity;

      optimizedItems.push({
        productId: item.productId,
        quantity: item.quantity,
        selectedStoreId: selectedPrice.storeId,
        storeName: selectedPrice.store.name,
        price: selectedPrice.price,
        originalPrice,
        savings: itemSavings,
        hasPromotion: !!bestPriceData.promotion,
        promotionDetails: bestPriceData.promotion
          ? `${bestPriceData.promotion.title} - ${bestPriceData.promotion.description}`
          : undefined,
      });

      totalCost += itemTotal;
      totalSavings += itemSavings;

      // Update store distribution
      storeDistribution[selectedPrice.storeId] =
        (storeDistribution[selectedPrice.storeId] || 0) + 1;
    }

    // Check max stores constraint
    const numberOfStores = Object.keys(storeDistribution).length;
    if (userPreferences?.maxStores && numberOfStores > userPreferences.maxStores) {
      // Re-optimize to reduce number of stores
      return this.consolidateStores(
        optimizedItems,
        userPreferences.maxStores,
        totalCost,
        totalSavings
      );
    }

    return {
      items: optimizedItems,
      totalCost,
      totalSavings,
      storeDistribution,
      numberOfStores,
    };
  }

  /**
   * Consolidate items into fewer stores while minimizing price increase
   */
  private static async consolidateStores(
    items: CartOptimization['items'],
    maxStores: number,
    originalCost: number,
    originalSavings: number
  ): Promise<CartOptimization> {
    // Group items by store
    const itemsByStore: Record<string, typeof items> = {};
    items.forEach((item) => {
      if (!itemsByStore[item.selectedStoreId]) {
        itemsByStore[item.selectedStoreId] = [];
      }
      itemsByStore[item.selectedStoreId].push(item);
    });

    // Sort stores by number of items (descending)
    const sortedStores = Object.entries(itemsByStore).sort(
      ([, a], [, b]) => b.length - a.length
    );

    // Keep top stores
    const selectedStores = sortedStores.slice(0, maxStores).map(([id]) => id);

    // Reassign items from excluded stores to selected stores
    const consolidatedItems: typeof items = [];
    let newTotalCost = 0;
    let newTotalSavings = 0;
    const newStoreDistribution: Record<string, number> = {};

    for (const [storeId, storeItems] of sortedStores) {
      if (selectedStores.includes(storeId)) {
        // Keep items from selected stores
        consolidatedItems.push(...storeItems);
        storeItems.forEach((item) => {
          newTotalCost += item.price * item.quantity;
          newTotalSavings += item.savings;
          newStoreDistribution[storeId] =
            (newStoreDistribution[storeId] || 0) + 1;
        });
      } else {
        // Reassign items from excluded stores
        for (const item of storeItems) {
          // Find best price among selected stores
          const product = await prisma.product.findUnique({
            where: { id: item.productId },
            include: {
              prices: {
                where: {
                  storeId: { in: selectedStores },
                  inStock: true,
                },
                include: {
                  store: true,
                },
              },
            },
          });

          if (product && product.prices.length > 0) {
            const bestPrice = product.prices.reduce((min, curr) =>
              curr.price < min.price ? curr : min
            );

            consolidatedItems.push({
              ...item,
              selectedStoreId: bestPrice.storeId,
              storeName: bestPrice.store.name,
              price: bestPrice.price,
            });

            newTotalCost += bestPrice.price * item.quantity;
            newTotalSavings +=
              (item.originalPrice - bestPrice.price) * item.quantity;
            newStoreDistribution[bestPrice.storeId] =
              (newStoreDistribution[bestPrice.storeId] || 0) + 1;
          }
        }
      }
    }

    return {
      items: consolidatedItems,
      totalCost: newTotalCost,
      totalSavings: newTotalSavings,
      storeDistribution: newStoreDistribution,
      numberOfStores: Object.keys(newStoreDistribution).length,
    };
  }

  /**
   * Get active promotions for user's favorite products
   */
  static async getPromotionAlerts(userId: string): Promise<
    Array<{
      product: Product;
      promotion: Promotion;
      store: {
        id: string;
        name: string;
        logo: string;
      };
      originalPrice: number;
      discountedPrice: number;
      savings: number;
    }>
  > {
    const favoriteProducts = await prisma.favoriteProduct.findMany({
      where: { userId },
      include: {
        product: {
          include: {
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
            prices: true,
          },
        },
      },
    });

    const alerts: any[] = [];

    for (const fav of favoriteProducts) {
      for (const promo of fav.product.promotions) {
        const price = fav.product.prices.find(
          (p) => p.storeId === promo.storeId
        );
        if (!price) continue;

        let discountedPrice = price.price;
        if (promo.discountType === 'PERCENTAGE') {
          discountedPrice = price.price * (1 - promo.discountValue / 100);
        } else if (promo.discountType === 'FIXED') {
          discountedPrice = price.price - promo.discountValue;
        }

        alerts.push({
          product: fav.product,
          promotion: promo,
          store: promo.store,
          originalPrice: price.price,
          discountedPrice,
          savings: price.price - discountedPrice,
        });
      }
    }

    return alerts;
  }
}
