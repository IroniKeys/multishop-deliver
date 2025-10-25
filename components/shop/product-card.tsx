"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingDown, ShoppingCart, Heart, Info } from "lucide-react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { formatPrice } from "@/lib/utils"

interface ProductCardProps {
  product: {
    id: string
    name: string
    description: string
    image: string
    brand: string | null
    unit: string
    prices: Array<{
      store: string
      storeName: string
      price: number
      discount: number
      isPromo: boolean
      promoText?: string
    }>
    tags: string[]
    isOrganic?: boolean
    isLocal?: boolean
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedStore, setSelectedStore] = useState<string | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)
  const [quantity, setQuantity] = useState(1)

  // Calculate best price and savings
  const sortedPrices = [...product.prices].sort((a, b) => a.price - b.price)
  const bestPrice = sortedPrices[0]
  const worstPrice = sortedPrices[sortedPrices.length - 1]
  const savings = worstPrice.price - bestPrice.price

  const handleAddToCart = () => {
    const store = selectedStore || bestPrice.store
    console.log('Add to cart:', { product: product.id, store, quantity })
    // In production, this would update cart state/context
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
      <CardContent className="p-0">
        {/* Image */}
        <div className="relative h-48 bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isOrganic && (
              <Badge variant="success" className="text-xs">
                Bio
              </Badge>
            )}
            {product.isLocal && (
              <Badge className="bg-blue-500 text-xs">
                Local
              </Badge>
            )}
            {bestPrice.isPromo && (
              <Badge variant="destructive" className="text-xs animate-pulse">
                Promo
              </Badge>
            )}
          </div>

          {/* Favorite button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-white/80 hover:bg-white"
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart
              className={`h-5 w-5 ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
              }`}
            />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {/* Product info */}
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {product.brand && `${product.brand} • `}
              {product.description}
            </p>
          </div>

          {/* Best price */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-green-700 font-medium">
                Meilleur prix
              </span>
              {savings > 0 && (
                <div className="flex items-center text-green-600 text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  <span className="font-semibold">
                    Économie: {formatPrice(savings)}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {formatPrice(bestPrice.price)}
                </div>
                <div className="text-xs text-green-700">
                  chez {bestPrice.storeName}
                </div>
              </div>
              {bestPrice.isPromo && (
                <Badge variant="destructive">
                  {bestPrice.promoText}
                </Badge>
              )}
            </div>
          </div>

          {/* Price comparison dialog trigger */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full" size="sm">
                <Info className="h-4 w-4 mr-2" />
                Comparer les prix ({product.prices.length} enseignes)
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{product.name}</DialogTitle>
              </DialogHeader>

              <div className="space-y-3">
                {sortedPrices.map((priceInfo, index) => (
                  <div
                    key={priceInfo.store}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedStore === priceInfo.store
                        ? 'border-primary bg-primary/5'
                        : index === 0
                        ? 'border-green-300 bg-green-50'
                        : 'hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedStore(priceInfo.store)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative h-8 w-16">
                          <Image
                            src={`/${priceInfo.store}-logo.png`}
                            alt={priceInfo.storeName}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <div>
                          <div className="font-semibold">
                            {priceInfo.storeName}
                          </div>
                          {index === 0 && (
                            <div className="text-xs text-green-600 font-medium">
                              Meilleur prix
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-2xl font-bold">
                          {formatPrice(priceInfo.price)}
                        </div>
                        {index > 0 && (
                          <div className="text-xs text-red-600">
                            +{formatPrice(priceInfo.price - bestPrice.price)}
                          </div>
                        )}
                        {priceInfo.isPromo && (
                          <Badge variant="destructive" className="text-xs mt-1">
                            {priceInfo.promoText}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 border rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-2">
                  En choisissant {bestPrice.storeName}, vous économisez :
                </div>
                <div className="space-y-1">
                  {sortedPrices.slice(1).map((price) => (
                    <div
                      key={price.store}
                      className="flex justify-between text-sm"
                    >
                      <span>vs. {price.storeName}</span>
                      <span className="font-semibold text-green-600">
                        {formatPrice(price.price - bestPrice.price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Quantity and add to cart */}
          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-md">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </Button>
              <span className="px-4 font-semibold">{quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </Button>
            </div>

            <Button
              className="flex-1"
              onClick={handleAddToCart}
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Ajouter
            </Button>
          </div>

          {/* Selected store indicator */}
          {selectedStore && selectedStore !== bestPrice.store && (
            <div className="text-xs text-muted-foreground text-center">
              Sera acheté chez{' '}
              {product.prices.find(p => p.store === selectedStore)?.storeName}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
