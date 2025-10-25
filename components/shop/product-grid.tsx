"use client"

import { useState } from "react"
import { ProductCard } from "./product-card"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface ProductGridProps {
  category: string
  filters: any
}

// Mock data - In production, this would come from your API
const mockProducts = [
  {
    id: "1",
    name: "Lait demi-écrémé",
    description: "1L - Frais",
    image: "https://via.placeholder.com/200",
    brand: "Inex",
    unit: "1L",
    category: "produits-laitiers",
    prices: [
      { store: "colruyt", storeName: "Colruyt", price: 1.19, discount: 0, isPromo: false },
      { store: "carrefour", storeName: "Carrefour", price: 1.39, discount: 0, isPromo: false },
      { store: "delhaize", storeName: "Delhaize", price: 1.45, discount: 10, isPromo: true, promoText: "-10%" },
      { store: "aldi", storeName: "Aldi", price: 1.25, discount: 0, isPromo: false },
    ],
    tags: ["bio"],
    isOrganic: true
  },
  {
    id: "2",
    name: "Pain complet",
    description: "800g",
    image: "https://via.placeholder.com/200",
    brand: "Baguette d'Or",
    unit: "800g",
    category: "pain-patisserie",
    prices: [
      { store: "lidl", storeName: "Lidl", price: 1.49, discount: 0, isPromo: false },
      { store: "aldi", storeName: "Aldi", price: 1.55, discount: 0, isPromo: false },
      { store: "carrefour", storeName: "Carrefour", price: 1.89, discount: 20, isPromo: true, promoText: "1+1 gratuit" },
      { store: "colruyt", storeName: "Colruyt", price: 1.69, discount: 0, isPromo: false },
    ],
    tags: ["local"],
    isLocal: true
  },
  {
    id: "3",
    name: "Tomates en grappe",
    description: "1kg",
    image: "https://via.placeholder.com/200",
    brand: null,
    unit: "1kg",
    category: "fruits-legumes",
    prices: [
      { store: "aldi", storeName: "Aldi", price: 2.29, discount: 0, isPromo: false },
      { store: "delhaize", storeName: "Delhaize", price: 2.99, discount: 0, isPromo: false },
      { store: "colruyt", storeName: "Colruyt", price: 2.49, discount: 15, isPromo: true, promoText: "-15%" },
      { store: "lidl", storeName: "Lidl", price: 2.35, discount: 0, isPromo: false },
    ],
    tags: ["bio", "local"],
    isOrganic: true,
    isLocal: true
  },
  {
    id: "4",
    name: "Yaourt nature",
    description: "4x125g",
    image: "https://via.placeholder.com/200",
    brand: "Danone",
    unit: "500g",
    category: "produits-laitiers",
    prices: [
      { store: "colruyt", storeName: "Colruyt", price: 1.99, discount: 0, isPromo: false },
      { store: "carrefour", storeName: "Carrefour", price: 2.19, discount: 25, isPromo: true, promoText: "-25%" },
      { store: "delhaize", storeName: "Delhaize", price: 2.29, discount: 0, isPromo: false },
      { store: "intermarche", storeName: "Intermarché", price: 2.09, discount: 0, isPromo: false },
    ],
    tags: []
  },
  {
    id: "5",
    name: "Poulet fermier",
    description: "1.2kg environ",
    image: "https://via.placeholder.com/200",
    brand: null,
    unit: "1.2kg",
    category: "viandes-poissons",
    prices: [
      { store: "delhaize", storeName: "Delhaize", price: 8.99, discount: 0, isPromo: false },
      { store: "carrefour", storeName: "Carrefour", price: 9.49, discount: 0, isPromo: false },
      { store: "colruyt", storeName: "Colruyt", price: 8.79, discount: 10, isPromo: true, promoText: "-10%" },
      { store: "aldi", storeName: "Aldi", price: 7.99, discount: 0, isPromo: false },
    ],
    tags: ["local"]
  },
  {
    id: "6",
    name: "Coca-Cola",
    description: "6x33cl",
    image: "https://via.placeholder.com/200",
    brand: "Coca-Cola",
    unit: "2L",
    category: "boissons",
    prices: [
      { store: "colruyt", storeName: "Colruyt", price: 3.99, discount: 0, isPromo: false },
      { store: "carrefour", storeName: "Carrefour", price: 4.49, discount: 30, isPromo: true, promoText: "2 pour 7€" },
      { store: "delhaize", storeName: "Delhaize", price: 4.29, discount: 0, isPromo: false },
      { store: "lidl", storeName: "Lidl", price: 3.79, discount: 0, isPromo: false },
    ],
    tags: []
  }
]

export function ProductGrid({ category, filters }: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("")

  // Filter products based on category and filters
  const filteredProducts = mockProducts.filter(product => {
    // Category filter
    if (category && product.category !== category) return false

    // Search filter
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }

    // Store filter
    if (filters.stores.length > 0) {
      const hasStore = product.prices.some(p => filters.stores.includes(p.store))
      if (!hasStore) return false
    }

    // Dietary filters
    if (filters.dietary.length > 0) {
      const hasDietary = filters.dietary.every((d: string) => {
        if (d === 'bio') return product.isOrganic
        if (d === 'local') return product.isLocal
        return product.tags.includes(d)
      })
      if (!hasDietary) return false
    }

    // Promo only filter
    if (filters.onlyPromo) {
      const hasPromo = product.prices.some(p => p.isPromo)
      if (!hasPromo) return false
    }

    // Price range filter
    const minPrice = Math.min(...product.prices.map(p => p.price))
    if (minPrice < filters.priceRange[0] || minPrice > filters.priceRange[1]) {
      return false
    }

    return true
  })

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (filters.sortBy) {
      case 'best-price':
        const aMin = Math.min(...a.prices.map(p => p.price))
        const bMin = Math.min(...b.prices.map(p => p.price))
        return aMin - bMin
      case 'discount':
        const aMaxDiscount = Math.max(...a.prices.map(p => p.discount))
        const bMaxDiscount = Math.max(...b.prices.map(p => p.discount))
        return bMaxDiscount - aMaxDiscount
      case 'name':
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  return (
    <div className="space-y-6">
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="search"
          placeholder="Rechercher un produit..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {sortedProducts.length} produit{sortedProducts.length > 1 ? 's' : ''} trouvé{sortedProducts.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* No results */}
      {sortedProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            Aucun produit trouvé avec ces critères.
          </p>
        </div>
      )}
    </div>
  )
}
