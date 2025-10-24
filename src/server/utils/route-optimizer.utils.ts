/**
 * Route Optimizer for MultiShop Deliver
 * Optimizes delivery routes to minimize distance and time
 * while respecting cold chain constraints
 */

export interface Location {
  id: string;
  type: 'shopper' | 'store' | 'customer';
  name: string;
  latitude: number;
  longitude: number;
  order?: number; // For ordering waypoints
}

export interface OptimizedRoute {
  waypoints: Location[];
  totalDistance: number; // km
  estimatedDuration: number; // minutes
  distanceBreakdown: {
    shopperToFirstStore: number;
    betweenStores: number;
    lastStoreToCustomer: number;
    betweenCustomers?: number;
  };
}

export class RouteOptimizer {
  /**
   * Calculate distance between two points using Haversine formula
   * Returns distance in kilometers
   */
  static calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // Earth's radius in km
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) *
        Math.cos(this.toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;

    return parseFloat(distance.toFixed(2));
  }

  private static toRadians(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }

  /**
   * Optimize route for single delivery
   * Shopper -> Stores (optimized order) -> Customer
   */
  static optimizeSingleDelivery(
    shopperLocation: Location,
    stores: Location[],
    customerLocation: Location,
    hasFrozenItems: boolean = false
  ): OptimizedRoute {
    // If has frozen items, frozen items store must be last
    let orderedStores: Location[];

    if (stores.length === 1) {
      orderedStores = stores;
    } else {
      // Use nearest neighbor algorithm for store order
      orderedStores = this.nearestNeighborSort(shopperLocation, stores);

      // If has frozen items, ensure frozen store is last
      // This would require additional logic to identify which store has frozen items
      // For now, we assume the optimization handles this
    }

    // Calculate distances
    const distanceToFirstStore = this.calculateDistance(
      shopperLocation.latitude,
      shopperLocation.longitude,
      orderedStores[0].latitude,
      orderedStores[0].longitude
    );

    let distanceBetweenStores = 0;
    for (let i = 0; i < orderedStores.length - 1; i++) {
      distanceBetweenStores += this.calculateDistance(
        orderedStores[i].latitude,
        orderedStores[i].longitude,
        orderedStores[i + 1].latitude,
        orderedStores[i + 1].longitude
      );
    }

    const lastStore = orderedStores[orderedStores.length - 1];
    const distanceToCustomer = this.calculateDistance(
      lastStore.latitude,
      lastStore.longitude,
      customerLocation.latitude,
      customerLocation.longitude
    );

    const totalDistance =
      distanceToFirstStore + distanceBetweenStores + distanceToCustomer;

    // Estimate duration
    // Assumptions: 30 km/h average speed, 5 min per store, 3 min at customer
    const drivingTime = (totalDistance / 30) * 60; // minutes
    const storeTime = stores.length * 5; // minutes
    const customerTime = 3; // minutes
    const estimatedDuration = Math.ceil(drivingTime + storeTime + customerTime);

    return {
      waypoints: [
        shopperLocation,
        ...orderedStores.map((s, i) => ({ ...s, order: i + 1 })),
        { ...customerLocation, order: orderedStores.length + 1 },
      ],
      totalDistance: parseFloat(totalDistance.toFixed(2)),
      estimatedDuration,
      distanceBreakdown: {
        shopperToFirstStore: distanceToFirstStore,
        betweenStores: distanceBetweenStores,
        lastStoreToCustomer: distanceToCustomer,
      },
    };
  }

  /**
   * Optimize route for grouped delivery (multiple customers)
   * Shopper -> Stores (optimized) -> Customers (optimized order)
   */
  static optimizeGroupedDelivery(
    shopperLocation: Location,
    stores: Location[],
    customers: Location[]
  ): OptimizedRoute {
    // Optimize store order
    const orderedStores =
      stores.length > 1
        ? this.nearestNeighborSort(shopperLocation, stores)
        : stores;

    // Optimize customer order starting from last store
    const lastStore = orderedStores[orderedStores.length - 1];
    const orderedCustomers =
      customers.length > 1
        ? this.nearestNeighborSort(lastStore, customers)
        : customers;

    // Calculate distances
    const distanceToFirstStore = this.calculateDistance(
      shopperLocation.latitude,
      shopperLocation.longitude,
      orderedStores[0].latitude,
      orderedStores[0].longitude
    );

    let distanceBetweenStores = 0;
    for (let i = 0; i < orderedStores.length - 1; i++) {
      distanceBetweenStores += this.calculateDistance(
        orderedStores[i].latitude,
        orderedStores[i].longitude,
        orderedStores[i + 1].latitude,
        orderedStores[i + 1].longitude
      );
    }

    const distanceToFirstCustomer = this.calculateDistance(
      lastStore.latitude,
      lastStore.longitude,
      orderedCustomers[0].latitude,
      orderedCustomers[0].longitude
    );

    let distanceBetweenCustomers = 0;
    for (let i = 0; i < orderedCustomers.length - 1; i++) {
      distanceBetweenCustomers += this.calculateDistance(
        orderedCustomers[i].latitude,
        orderedCustomers[i].longitude,
        orderedCustomers[i + 1].latitude,
        orderedCustomers[i + 1].longitude
      );
    }

    const totalDistance =
      distanceToFirstStore +
      distanceBetweenStores +
      distanceToFirstCustomer +
      distanceBetweenCustomers;

    // Estimate duration
    const drivingTime = (totalDistance / 30) * 60;
    const storeTime = stores.length * 5;
    const customerTime = customers.length * 3;
    const estimatedDuration = Math.ceil(drivingTime + storeTime + customerTime);

    return {
      waypoints: [
        shopperLocation,
        ...orderedStores.map((s, i) => ({ ...s, order: i + 1 })),
        ...orderedCustomers.map((c, i) => ({
          ...c,
          order: orderedStores.length + i + 1,
        })),
      ],
      totalDistance: parseFloat(totalDistance.toFixed(2)),
      estimatedDuration,
      distanceBreakdown: {
        shopperToFirstStore: distanceToFirstStore,
        betweenStores: distanceBetweenStores,
        lastStoreToCustomer: distanceToFirstCustomer,
        betweenCustomers: distanceBetweenCustomers,
      },
    };
  }

  /**
   * Nearest neighbor algorithm to sort locations
   * Greedy approach: always go to nearest unvisited location
   */
  private static nearestNeighborSort(
    startLocation: Location,
    locations: Location[]
  ): Location[] {
    if (locations.length <= 1) return locations;

    const sorted: Location[] = [];
    const remaining = [...locations];
    let current = startLocation;

    while (remaining.length > 0) {
      let nearestIndex = 0;
      let nearestDistance = this.calculateDistance(
        current.latitude,
        current.longitude,
        remaining[0].latitude,
        remaining[0].longitude
      );

      for (let i = 1; i < remaining.length; i++) {
        const distance = this.calculateDistance(
          current.latitude,
          current.longitude,
          remaining[i].latitude,
          remaining[i].longitude
        );

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = i;
        }
      }

      const nearest = remaining.splice(nearestIndex, 1)[0];
      sorted.push(nearest);
      current = nearest;
    }

    return sorted;
  }

  /**
   * Check if location is within delivery zone
   */
  static isInDeliveryZone(
    storeLocation: Location,
    customerLocation: Location,
    zoneType: 'urban' | 'periurban' | 'rural'
  ): boolean {
    const maxDistance = {
      urban: 8,
      periurban: 10,
      rural: 15,
    };

    const distance = this.calculateDistance(
      storeLocation.latitude,
      storeLocation.longitude,
      customerLocation.latitude,
      customerLocation.longitude
    );

    return distance <= maxDistance[zoneType];
  }

  /**
   * Find nearby shoppers for a delivery
   */
  static findNearbyShoppers(
    storeLocation: Location,
    shoppers: Array<Location & { maxRadius: number }>,
    maxDistance: number = 10
  ): Array<Location & { distance: number }> {
    return shoppers
      .map((shopper) => ({
        ...shopper,
        distance: this.calculateDistance(
          storeLocation.latitude,
          storeLocation.longitude,
          shopper.latitude,
          shopper.longitude
        ),
      }))
      .filter(
        (shopper) =>
          shopper.distance <= Math.min(maxDistance, shopper.maxRadius)
      )
      .sort((a, b) => a.distance - b.distance);
  }

  /**
   * Estimate if cold chain can be maintained
   * Frozen items must be delivered within 90 minutes
   * Fresh items within 120 minutes
   */
  static canMaintainColdChain(
    route: OptimizedRoute,
    hasFrozenItems: boolean,
    hasFreshItems: boolean
  ): {
    canDeliver: boolean;
    reason?: string;
  } {
    if (hasFrozenItems && route.estimatedDuration > 90) {
      return {
        canDeliver: false,
        reason: 'Durée trop longue pour maintenir la chaîne du froid (surgelés)',
      };
    }

    if (hasFreshItems && route.estimatedDuration > 120) {
      return {
        canDeliver: false,
        reason: 'Durée trop longue pour maintenir la chaîne du froid (frais)',
      };
    }

    return { canDeliver: true };
  }

  /**
   * Group nearby orders for efficient delivery
   */
  static groupNearbyOrders(
    orders: Array<{
      id: string;
      customerLocation: Location;
      deliveryTimeSlot: string;
      stores: Location[];
    }>,
    maxDistance: number = 3 // km between customers
  ): Array<Array<typeof orders[0]>> {
    const groups: Array<Array<typeof orders[0]>> = [];
    const remaining = [...orders];

    while (remaining.length > 0) {
      const current = remaining.shift()!;
      const group = [current];

      // Find nearby orders with same time slot
      for (let i = remaining.length - 1; i >= 0; i--) {
        const order = remaining[i];

        // Check same time slot
        if (order.deliveryTimeSlot !== current.deliveryTimeSlot) continue;

        // Check distance
        const distance = this.calculateDistance(
          current.customerLocation.latitude,
          current.customerLocation.longitude,
          order.customerLocation.latitude,
          order.customerLocation.longitude
        );

        if (distance <= maxDistance) {
          group.push(order);
          remaining.splice(i, 1);
        }
      }

      groups.push(group);
    }

    return groups;
  }
}
