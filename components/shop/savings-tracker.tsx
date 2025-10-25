"use client"

import { motion } from "framer-motion"
import { TrendingDown, ShoppingCart, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useState, useEffect } from "react"

export function SavingsTracker() {
  const [cartItems, setCartItems] = useState(5)
  const [totalSavings, setTotalSavings] = useState(12.45)
  const [totalPrice, setTotalPrice] = useState(67.30)

  return (
    <div className="sticky top-16 z-40 bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          {/* Cart info */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 rounded-full p-2">
                <ShoppingCart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Panier</div>
                <div className="font-bold">{cartItems} articles</div>
              </div>
            </div>

            <div className="h-10 w-px bg-border hidden md:block"></div>

            <div className="flex items-center gap-3">
              <div className="bg-blue-50 rounded-full p-2">
                <Package className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Total</div>
                <div className="font-bold">{totalPrice.toFixed(2)} €</div>
              </div>
            </div>

            <div className="h-10 w-px bg-border hidden md:block"></div>

            {/* Savings */}
            <motion.div
              className="flex items-center gap-3"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="bg-green-50 rounded-full p-2">
                <TrendingDown className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-green-700 font-medium">Économies</div>
                <div className="font-bold text-green-600 text-lg">
                  {totalSavings.toFixed(2)} €
                </div>
              </div>
            </motion.div>
          </div>

          {/* Action button */}
          <Link href="/cart">
            <Button size="lg" className="relative">
              Voir le panier
              <Badge
                variant="secondary"
                className="ml-2 bg-white text-primary"
              >
                {cartItems}
              </Badge>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
