import express from 'express';
import { PrismaClient } from '@prisma/client';
import { query } from 'express-validator';
import { AppError, asyncHandler } from '../middleware/error.middleware';

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @route   GET /api/stores
 * @desc    Get all stores
 * @access  Public
 */
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const stores = await prisma.store.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: {
            productPrices: true,
            promotions: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    });

    res.json({
      success: true,
      data: stores,
    });
  })
);

/**
 * @route   GET /api/stores/:id
 * @desc    Get single store
 * @access  Public
 */
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const { id } = req.params;

    const store = await prisma.store.findUnique({
      where: { id },
      include: {
        storeLocations: {
          where: { isActive: true },
          orderBy: { city: 'asc' },
        },
        _count: {
          select: {
            productPrices: true,
            promotions: true,
          },
        },
      },
    });

    if (!store) {
      throw new AppError('Enseigne non trouvée', 404);
    }

    res.json({
      success: true,
      data: store,
    });
  })
);

/**
 * @route   GET /api/stores/:id/locations
 * @desc    Get store locations with optional filtering
 * @access  Public
 */
router.get(
  '/:id/locations',
  [
    query('city').optional().isString(),
    query('postalCode').optional().isString(),
    query('latitude').optional().isFloat(),
    query('longitude').optional().isFloat(),
    query('radius').optional().isFloat(), // in km
  ],
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { city, postalCode, latitude, longitude, radius = 10 } = req.query;

    const where: any = {
      storeId: id,
      isActive: true,
    };

    if (city) {
      where.city = { contains: city as string, mode: 'insensitive' };
    }

    if (postalCode) {
      where.postalCode = postalCode;
    }

    let locations = await prisma.storeLocation.findMany({
      where,
      orderBy: { city: 'asc' },
    });

    // Filter by distance if coordinates provided
    if (latitude && longitude) {
      const lat = parseFloat(latitude as string);
      const lon = parseFloat(longitude as string);
      const maxRadius = parseFloat(radius as string);

      locations = locations.filter((location) => {
        const distance = calculateDistance(
          lat,
          lon,
          location.latitude,
          location.longitude
        );
        return distance <= maxRadius;
      });

      // Add distance to each location
      locations = locations.map((location) => ({
        ...location,
        distance: calculateDistance(
          lat,
          lon,
          location.latitude,
          location.longitude
        ),
      })) as any;

      // Sort by distance
      locations.sort((a: any, b: any) => a.distance - b.distance);
    }

    res.json({
      success: true,
      data: locations,
    });
  })
);

/**
 * @route   GET /api/stores/:id/promotions
 * @desc    Get active promotions for a store
 * @access  Public
 */
router.get(
  '/:id/promotions',
  asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { category } = req.query;

    const where: any = {
      storeId: id,
      isActive: true,
      validFrom: { lte: new Date() },
      validUntil: { gte: new Date() },
    };

    if (category) {
      where.product = {
        category: category,
      };
    }

    const promotions = await prisma.promotion.findMany({
      where,
      include: {
        product: {
          select: {
            id: true,
            name: true,
            brand: true,
            imageUrl: true,
            category: true,
          },
        },
        store: {
          select: {
            id: true,
            name: true,
            logo: true,
          },
        },
      },
      orderBy: { validUntil: 'asc' },
    });

    res.json({
      success: true,
      data: promotions,
    });
  })
);

/**
 * @route   GET /api/stores/nearby/search
 * @desc    Find nearby stores
 * @access  Public
 */
router.get(
  '/nearby/search',
  [
    query('latitude').notEmpty().isFloat(),
    query('longitude').notEmpty().isFloat(),
    query('radius').optional().isFloat(),
  ],
  asyncHandler(async (req, res) => {
    const { latitude, longitude, radius = 10 } = req.query;

    const lat = parseFloat(latitude as string);
    const lon = parseFloat(longitude as string);
    const maxRadius = parseFloat(radius as string);

    // Get all store locations
    const allLocations = await prisma.storeLocation.findMany({
      where: { isActive: true },
      include: {
        store: {
          select: {
            id: true,
            name: true,
            logo: true,
            hasCollectService: true,
          },
        },
      },
    });

    // Filter by distance
    const nearbyLocations = allLocations
      .map((location) => ({
        ...location,
        distance: calculateDistance(lat, lon, location.latitude, location.longitude),
      }))
      .filter((location) => location.distance <= maxRadius)
      .sort((a, b) => a.distance - b.distance);

    // Group by store
    const storeMap = new Map();
    nearbyLocations.forEach((location) => {
      if (!storeMap.has(location.store.id)) {
        storeMap.set(location.store.id, {
          ...location.store,
          locations: [],
        });
      }
      storeMap.get(location.store.id).locations.push({
        id: location.id,
        name: location.name,
        address: location.address,
        city: location.city,
        postalCode: location.postalCode,
        latitude: location.latitude,
        longitude: location.longitude,
        distance: location.distance,
      });
    });

    const stores = Array.from(storeMap.values());

    res.json({
      success: true,
      data: stores,
    });
  })
);

// Helper function to calculate distance between two coordinates
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return parseFloat(distance.toFixed(2));
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

export default router;
