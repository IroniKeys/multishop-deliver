"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Trash2, Plus, Minus, TrendingDown, ShoppingCart, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { formatPrice } from "@/lib/utils"

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      productId: "1",
      productName: "Lait demi-écrémé 1L",
      storeName: "Colruyt",
      storeId: "colruyt",
      price: 1.19,
      quantity: 2,
      image: "https://via.placeholder.com/100",
      savingsVsOthers: 0.25
    },
    {
      id: "2",
      productId: "2",
      productName: "Pain complet 800g",
      storeName: "Lidl",
      storeId: "lidl",
      price: 1.49,
      quantity: 1,
      image: "https://via.placeholder.com/100",
      savingsVsOthers: 0.40
    },
    {
      id: "3",
      productId: "3",
      productName: "Tomates en grappe 1kg",
      storeName: "Aldi",
      storeId: "aldi",
      price: 2.29,
      quantity: 2,
      image: "https://via.placeholder.com/100",
      savingsVsOthers: 0.70
    }
  ])

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    )
  }

  const removeItem = (id: string) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalSavings = cartItems.reduce((sum, item) => sum + item.savingsVsOthers * item.quantity, 0)
  const deliveryFee = 12.50
  const platformFee = 4.99
  const total = subtotal + deliveryFee + platformFee

  // Get unique stores
  const stores = Array.from(new Set(cartItems.map(item => item.storeId)))
  const numStores = stores.length

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Mon panier</h1>

          {cartItems.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <ShoppingCart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold mb-2">Votre panier est vide</h2>
                <p className="text-muted-foreground mb-6">
                  Commencez vos courses et économisez jusqu'à 20%
                </p>
                <Link href="/shop">
                  <Button>
                    Commencer mes courses
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart items */}
              <div className="lg:col-span-2 space-y-4">
                {/* Stores breakdown */}
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 text-blue-900">
                      <span className="font-medium">
                        Vos courses proviennent de {numStores} magasin{numStores > 1 ? 's' : ''}:
                      </span>
                      {stores.map(store => (
                        <Badge key={store} variant="secondary">
                          {store.charAt(0).toUpperCase() + store.slice(1)}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Cart items */}
                <Card>
                  <CardHeader>
                    <CardTitle>Articles ({cartItems.length})</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {cartItems.map((item) => (
                      <div key={item.id}>
                        <div className="flex gap-4">
                          {/* Image */}
                          <div className="relative h-24 w-24 rounded-lg overflow-hidden bg-gray-100">
                            <Image
                              src={item.image}
                              alt={item.productName}
                              fill
                              className="object-cover"
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1">
                            <h3 className="font-semibold">{item.productName}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                {item.storeName}
                              </Badge>
                              {item.savingsVsOthers > 0 && (
                                <span className="text-xs text-green-600 flex items-center">
                                  <TrendingDown className="h-3 w-3 mr-1" />
                                  -{formatPrice(item.savingsVsOthers)}
                                </span>
                              )}
                            </div>

                            {/* Quantity controls */}
                            <div className="flex items-center gap-4 mt-3">
                              <div className="flex items-center border rounded-md">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, -1)}
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="px-4 font-semibold">{item.quantity}</span>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => updateQuantity(item.id, 1)}
                                >
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>

                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-600 hover:text-red-700"
                                onClick={() => removeItem(item.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <div className="text-xl font-bold">
                              {formatPrice(item.price * item.quantity)}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {formatPrice(item.price)} × {item.quantity}
                            </div>
                          </div>
                        </div>
                        <Separator className="mt-4" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-4">
                  {/* Savings card */}
                  <Card className="bg-green-50 border-green-200 savings-glow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-green-700 font-medium">
                          Économies totales
                        </span>
                        <TrendingDown className="h-5 w-5 text-green-600" />
                      </div>
                      <div className="text-3xl font-bold text-green-600 mb-1">
                        {formatPrice(totalSavings)}
                      </div>
                      <p className="text-sm text-green-700">
                        vs. un seul magasin
                      </p>
                    </CardContent>
                  </Card>

                  {/* Total card */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Récapitulatif</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sous-total ({cartItems.length} articles)</span>
                        <span className="font-semibold">{formatPrice(subtotal)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Frais de livraison</span>
                        <span className="font-semibold">{formatPrice(deliveryFee)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Frais de plateforme</span>
                        <span className="font-semibold">{formatPrice(platformFee)}</span>
                      </div>

                      <Separator />

                      <div className="flex justify-between text-lg">
                        <span className="font-bold">Total</span>
                        <span className="font-bold">{formatPrice(total)}</span>
                      </div>

                      <Link href="/checkout" className="block">
                        <Button className="w-full" size="lg">
                          Passer commande
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>

                      <p className="text-xs text-center text-muted-foreground">
                        Livraison estimée sous 24-48h
                      </p>
                    </CardContent>
                  </Card>

                  {/* Premium upsell */}
                  <Card className="bg-gradient-primary text-white">
                    <CardContent className="p-6">
                      <h3 className="font-bold text-lg mb-2">
                        Passez Premium !
                      </h3>
                      <p className="text-sm mb-4 text-white/90">
                        1 livraison gratuite/semaine + alertes exclusives pour seulement 9,99€/mois
                      </p>
                      <Link href="/premium">
                        <Button variant="secondary" className="w-full">
                          En savoir plus
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
