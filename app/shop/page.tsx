"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CategoryGrid } from "@/components/shop/category-grid"
import { ProductFilters } from "@/components/shop/product-filters"
import { ProductGrid } from "@/components/shop/product-grid"
import { SavingsTracker } from "@/components/shop/savings-tracker"
import { useState } from "react"

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    stores: [],
    priceRange: [0, 100],
    dietary: [],
    onlyPromo: false,
    sortBy: 'best-price'
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero banner */}
        <div className="bg-gradient-success py-8">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Faites vos courses
            </h1>
            <p className="text-white/90">
              Comparez les prix, optimisez votre panier et économisez jusqu'à 20%
            </p>
          </div>
        </div>

        {/* Savings tracker - sticky */}
        <SavingsTracker />

        <div className="container mx-auto px-4 py-8">
          {!selectedCategory ? (
            /* Category selection */
            <CategoryGrid onSelectCategory={setSelectedCategory} />
          ) : (
            /* Products with filters */
            <div className="grid lg:grid-cols-4 gap-6">
              {/* Filters sidebar */}
              <aside className="lg:col-span-1">
                <ProductFilters
                  filters={filters}
                  onFiltersChange={setFilters}
                  onBack={() => setSelectedCategory(null)}
                />
              </aside>

              {/* Products grid */}
              <div className="lg:col-span-3">
                <ProductGrid
                  category={selectedCategory}
                  filters={filters}
                />
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
