import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-BE', {
    style: 'currency',
    currency: 'EUR',
  }).format(price)
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('fr-BE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date))
}

export function calculateSavings(prices: { store: string; price: number }[]): {
  bestPrice: number;
  bestStore: string;
  savings: Record<string, number>;
} {
  const sorted = [...prices].sort((a, b) => a.price - b.price)
  const best = sorted[0]
  const savings: Record<string, number> = {}

  prices.forEach((p) => {
    if (p.store !== best.store) {
      savings[p.store] = p.price - best.price
    }
  })

  return {
    bestPrice: best.price,
    bestStore: best.store,
    savings,
  }
}

export function calculateDeliveryFee(params: {
  distanceKm: number;
  numItems: number;
  numStores: number;
  isGrouped: boolean;
  zone: 'urban' | 'suburban' | 'rural';
}): number {
  const { distanceKm, numItems, numStores, isGrouped, zone } = params

  const baseRate = 7
  const kmRate = 0.22
  const itemRate = 0.06
  const multiStoreBonus = numStores >= 3 ? 5.5 : 0

  let fee = baseRate + (distanceKm * kmRate) + (numItems * itemRate) + multiStoreBonus

  if (isGrouped) {
    fee = fee * 0.7 // 30% discount for grouped delivery
  }

  // Zone adjustment
  const zoneMultipliers = {
    urban: 1,
    suburban: 1.15,
    rural: 1.35,
  }

  fee *= zoneMultipliers[zone]

  return Math.round(fee * 100) / 100
}

export function generateReferralCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

export function getZoneFromPostalCode(postalCode: string): 'urban' | 'suburban' | 'rural' {
  // Simplified logic - you would have a proper mapping
  const code = parseInt(postalCode)
  if (code >= 1000 && code <= 1299) return 'urban' // Brussels
  if (code >= 4000 && code <= 4099) return 'urban' // Liège
  return 'suburban'
}

export function optimizeRoute(
  stores: { id: string; name: string; lat: number; lng: number }[],
  deliveryPoint: { lat: number; lng: number }
): string[] {
  // Simple nearest-neighbor algorithm
  // In production, you'd use Google Maps Distance Matrix API
  const remaining = [...stores]
  const route: string[] = []
  let current = deliveryPoint

  while (remaining.length > 0) {
    let nearest = remaining[0]
    let minDist = distance(current, nearest)

    for (let i = 1; i < remaining.length; i++) {
      const dist = distance(current, remaining[i])
      if (dist < minDist) {
        minDist = dist
        nearest = remaining[i]
      }
    }

    route.push(nearest.id)
    remaining.splice(remaining.indexOf(nearest), 1)
    current = nearest
  }

  return route
}

function distance(
  p1: { lat: number; lng: number },
  p2: { lat: number; lng: number }
): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(p2.lat - p1.lat)
  const dLng = toRad(p2.lng - p1.lng)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(p1.lat)) *
      Math.cos(toRad(p2.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180
}
