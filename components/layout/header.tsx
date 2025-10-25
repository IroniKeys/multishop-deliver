"use client"

import { ShoppingCart, User, Menu, Search, Bell, TrendingDown } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export function Header() {
  const [cartCount, setCartCount] = useState(3)
  const [notificationCount, setNotificationCount] = useState(2)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto">
        {/* Top bar - Promo banner */}
        <div className="bg-gradient-success py-2 px-4 text-center text-white text-sm font-medium">
          <TrendingDown className="inline w-4 h-4 mr-2" />
          Économisez jusqu'à 20% sur vos courses ! Livraison gratuite pour les abonnés Premium
        </div>

        {/* Main header */}
        <div className="flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="gradient-primary rounded-lg p-2">
              <ShoppingCart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-primary bg-clip-text text-transparent">
              MultiShop Deliver
            </span>
          </Link>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Rechercher un produit, une marque..."
                className="pl-10 w-full"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                >
                  {notificationCount}
                </Badge>
              )}
            </Button>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge
                    variant="default"
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  >
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* User menu */}
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </Link>

            {/* Mobile menu */}
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-6 px-4 pb-3 text-sm font-medium">
          <Link href="/shop" className="hover:text-primary transition-colors">
            Faire mes courses
          </Link>
          <Link href="/promotions" className="hover:text-primary transition-colors text-green-600 font-semibold">
            Promotions
          </Link>
          <Link href="/stores" className="hover:text-primary transition-colors">
            Enseignes
          </Link>
          <Link href="/premium" className="hover:text-primary transition-colors">
            Premium
          </Link>
          <Link href="/parrainage" className="hover:text-primary transition-colors">
            Parrainage
          </Link>
          <Link href="/comment-ca-marche" className="hover:text-primary transition-colors">
            Comment ça marche ?
          </Link>
        </nav>
      </div>
    </header>
  )
}
