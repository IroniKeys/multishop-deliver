/**
 * Fee Calculator for MultiShop Deliver
 * Calculates delivery fees, service fees, and shopper compensation
 * according to the business plan specifications
 */

export interface FeeCalculation {
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  multiStoreFee: number;
  discount: number;
  securityDeposit: number;
  total: number;
}

export interface ShopperCompensation {
  baseCompensation: number;
  distanceCompensation: number;
  itemCompensation: number;
  storeBonus: number;
  groupBonus: number;
  totalCompensation: number;
  estimatedDuration: number; // in minutes
  hourlyRate: number;
}

export interface RouteDetails {
  distanceToFirstStore: number; // km
  distanceBetweenStores: number; // km
  distanceToCustomer: number; // km
  totalDistance: number; // km
}

export class FeeCalculator {
  // Constants from business plan
  private static readonly BASE_DELIVERY_FEE = parseFloat(
    process.env.BASE_DELIVERY_FEE || '4.99'
  );
  private static readonly MULTI_STORE_FEE = parseFloat(
    process.env.MULTI_STORE_FEE || '5.00'
  );
  private static readonly SERVICE_FEE_PERCENTAGE = parseFloat(
    process.env.SERVICE_FEE_PERCENTAGE || '0.05'
  );
  private static readonly SECURITY_DEPOSIT_PERCENTAGE = 0.1; // 10%

  // Shopper compensation constants
  private static readonly BASE_COMPENSATION = parseFloat(
    process.env.BASE_COMPENSATION || '7.00'
  );
  private static readonly DISTANCE_RATE = parseFloat(
    process.env.DISTANCE_RATE || '0.22'
  );
  private static readonly ITEM_RATE = parseFloat(
    process.env.ITEM_RATE || '0.06'
  );
  private static readonly MULTI_STORE_BONUS = parseFloat(
    process.env.MULTI_STORE_BONUS || '5.50'
  );
  private static readonly GROUP_BONUS = parseFloat(
    process.env.GROUP_BONUS || '7.00'
  );
  private static readonly SINGLE_STORE_COMPENSATION = 2.00;

  /**
   * Calculate fees for customer order
   */
  static calculateOrderFees(
    subtotal: number,
    numberOfStores: number,
    isPremium: boolean = false,
    discountAmount: number = 0
  ): FeeCalculation {
    // Service fee (platform commission)
    const serviceFee = subtotal * this.SERVICE_FEE_PERCENTAGE;

    // Delivery fee (free for premium with 1 delivery/week, otherwise base fee)
    const deliveryFee = isPremium ? 0 : this.BASE_DELIVERY_FEE;

    // Multi-store fee (if more than 3 stores)
    const multiStoreFee = numberOfStores > 3 ? this.MULTI_STORE_FEE : 0;

    // Calculate total before deposit
    const totalBeforeDeposit =
      subtotal + deliveryFee + serviceFee + multiStoreFee - discountAmount;

    // Security deposit (10% of total)
    const securityDeposit = totalBeforeDeposit * this.SECURITY_DEPOSIT_PERCENTAGE;

    // Final total (includes deposit)
    const total = totalBeforeDeposit + securityDeposit;

    return {
      subtotal,
      deliveryFee,
      serviceFee,
      multiStoreFee,
      discount: discountAmount,
      securityDeposit,
      total,
    };
  }

  /**
   * Calculate shopper compensation for individual order
   */
  static calculateShopperCompensation(
    numberOfItems: number,
    numberOfStores: number,
    route: RouteDetails,
    isGroupedDelivery: boolean = false
  ): ShopperCompensation {
    // Base compensation
    let baseCompensation = this.BASE_COMPENSATION;
    if (numberOfStores === 1) {
      baseCompensation = this.SINGLE_STORE_COMPENSATION;
    }

    // Distance compensation
    const distanceCompensation = route.totalDistance * this.DISTANCE_RATE;

    // Item compensation (per item scanned/handled)
    const itemCompensation = numberOfItems * this.ITEM_RATE;

    // Multi-store bonus (if 3 or more stores)
    const storeBonus = numberOfStores >= 3 ? this.MULTI_STORE_BONUS : 0;

    // Group delivery bonus (if delivering to 2+ customers)
    const groupBonus = isGroupedDelivery ? this.GROUP_BONUS : 0;

    // Total compensation
    const totalCompensation =
      baseCompensation +
      distanceCompensation +
      itemCompensation +
      storeBonus +
      groupBonus;

    // Estimate duration
    // Assumptions: 2 min/item shopping, 5 min/store overhead, driving at 30km/h avg
    const shoppingTime = numberOfItems * 2; // minutes
    const storeOverhead = numberOfStores * 5; // minutes
    const drivingTime = (route.totalDistance / 30) * 60; // minutes
    const estimatedDuration = shoppingTime + storeOverhead + drivingTime;

    // Calculate hourly rate
    const hourlyRate = (totalCompensation / estimatedDuration) * 60;

    return {
      baseCompensation,
      distanceCompensation,
      itemCompensation,
      storeBonus,
      groupBonus,
      totalCompensation,
      estimatedDuration: Math.ceil(estimatedDuration),
      hourlyRate: parseFloat(hourlyRate.toFixed(2)),
    };
  }

  /**
   * Calculate shopper compensation for grouped delivery
   * Split shared costs between customers
   */
  static calculateGroupedShopperCompensation(
    orders: Array<{
      numberOfItems: number;
      numberOfStores: number;
    }>,
    sharedRoute: RouteDetails,
    customerRoutes: RouteDetails[]
  ): Array<{
    customerId: number;
    compensation: ShopperCompensation;
    customerShare: number;
  }> {
    const numberOfCustomers = orders.length;
    const result: Array<any> = [];

    // Calculate total items and stores
    const totalItems = orders.reduce((sum, o) => sum + o.numberOfItems, 0);
    const maxStores = Math.max(...orders.map((o) => o.numberOfStores));

    // Shared costs (to be split)
    const sharedDistanceCompensation =
      (sharedRoute.distanceToFirstStore + sharedRoute.distanceBetweenStores) *
      this.DISTANCE_RATE;
    const sharedDistancePerCustomer = sharedDistanceCompensation / numberOfCustomers;

    // Group bonus (added once, shared by all)
    const groupBonusPerCustomer = this.GROUP_BONUS / numberOfCustomers;

    for (let i = 0; i < orders.length; i++) {
      const order = orders[i];
      const customerRoute = customerRoutes[i];

      // Individual costs
      const baseCompensation =
        order.numberOfStores === 1
          ? this.SINGLE_STORE_COMPENSATION
          : this.BASE_COMPENSATION;
      const itemCompensation = order.numberOfItems * this.ITEM_RATE;
      const storeBonus =
        order.numberOfStores >= 3 ? this.MULTI_STORE_BONUS : 0;

      // Customer-specific distance (from previous customer or last store to this customer)
      const customerDistanceCompensation =
        customerRoute.distanceToCustomer * this.DISTANCE_RATE;

      // Total for this customer
      const totalCompensation =
        baseCompensation +
        sharedDistancePerCustomer +
        customerDistanceCompensation +
        itemCompensation +
        storeBonus +
        groupBonusPerCustomer;

      // Estimate duration (shared time + individual time)
      const sharedTime =
        (sharedRoute.distanceToFirstStore + sharedRoute.distanceBetweenStores) /
        30 *
        60;
      const individualTime =
        order.numberOfItems * 2 +
        order.numberOfStores * 5 +
        (customerRoute.distanceToCustomer / 30) * 60;
      const estimatedDuration = sharedTime / numberOfCustomers + individualTime;

      const hourlyRate = (totalCompensation / estimatedDuration) * 60;

      result.push({
        customerId: i,
        compensation: {
          baseCompensation,
          distanceCompensation:
            sharedDistancePerCustomer + customerDistanceCompensation,
          itemCompensation,
          storeBonus,
          groupBonus: groupBonusPerCustomer,
          totalCompensation,
          estimatedDuration: Math.ceil(estimatedDuration),
          hourlyRate: parseFloat(hourlyRate.toFixed(2)),
        },
        customerShare: totalCompensation,
      });
    }

    return result;
  }

  /**
   * Calculate refund amount after shopping
   * Based on actual amount spent vs deposit
   */
  static calculateRefund(
    depositPaid: number,
    actualAmount: number,
    deliveryFee: number,
    serviceFee: number,
    multiStoreFee: number
  ): number {
    const totalCharged = actualAmount + deliveryFee + serviceFee + multiStoreFee;
    const refund = depositPaid - totalCharged;
    return Math.max(0, refund); // No negative refunds
  }

  /**
   * Apply premium subscription discount
   */
  static applyPremiumDiscount(fees: FeeCalculation): FeeCalculation {
    return {
      ...fees,
      deliveryFee: 0, // Free delivery for premium
      total: fees.total - fees.deliveryFee,
    };
  }

  /**
   * Apply referral credit discount
   */
  static applyReferralCredit(
    fees: FeeCalculation,
    creditAmount: number
  ): FeeCalculation {
    const discountApplied = Math.min(creditAmount, fees.total);
    return {
      ...fees,
      discount: fees.discount + discountApplied,
      total: fees.total - discountApplied,
    };
  }

  /**
   * Calculate delivery zone surcharge based on distance
   */
  static calculateZoneSurcharge(
    zoneType: 'urban' | 'periurban' | 'rural',
    distanceKm: number
  ): number {
    const maxDistance = {
      urban: 8,
      periurban: 10,
      rural: 15,
    };

    if (distanceKm > maxDistance[zoneType]) {
      return 0; // Outside delivery zone
    }

    // Surcharge for rural areas
    if (zoneType === 'rural' && distanceKm > 10) {
      return 2.0; // €2 surcharge for rural deliveries
    }

    return 0;
  }
}
