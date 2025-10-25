"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import {
  Apple,
  Beef,
  Milk,
  Bread,
  Carrot,
  Fish,
  ShoppingBag,
  Droplets,
  Sparkles,
  Baby,
  Home,
  Heart
} from "lucide-react"

interface CategoryGridProps {
  onSelectCategory: (category: string) => void
}

export function CategoryGrid({ onSelectCategory }: CategoryGridProps) {
  const categories = [
    {
      id: "fruits-legumes",
      name: "Fruits & Légumes",
      icon: Apple,
      color: "bg-green-50 hover:bg-green-100",
      iconColor: "text-green-600"
    },
    {
      id: "viandes-poissons",
      name: "Viandes & Poissons",
      icon: Beef,
      color: "bg-red-50 hover:bg-red-100",
      iconColor: "text-red-600"
    },
    {
      id: "produits-laitiers",
      name: "Produits laitiers",
      icon: Milk,
      color: "bg-blue-50 hover:bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      id: "pain-patisserie",
      name: "Pain & Pâtisserie",
      icon: Bread,
      color: "bg-amber-50 hover:bg-amber-100",
      iconColor: "text-amber-600"
    },
    {
      id: "epicerie",
      name: "Épicerie",
      icon: ShoppingBag,
      color: "bg-orange-50 hover:bg-orange-100",
      iconColor: "text-orange-600"
    },
    {
      id: "surgeles",
      name: "Surgelés",
      icon: Sparkles,
      color: "bg-cyan-50 hover:bg-cyan-100",
      iconColor: "text-cyan-600"
    },
    {
      id: "boissons",
      name: "Boissons",
      icon: Droplets,
      color: "bg-purple-50 hover:bg-purple-100",
      iconColor: "text-purple-600"
    },
    {
      id: "hygiene-beaute",
      name: "Hygiène & Beauté",
      icon: Heart,
      color: "bg-pink-50 hover:bg-pink-100",
      iconColor: "text-pink-600"
    },
    {
      id: "entretien",
      name: "Entretien",
      icon: Home,
      color: "bg-indigo-50 hover:bg-indigo-100",
      iconColor: "text-indigo-600"
    },
    {
      id: "bebe-enfant",
      name: "Bébé & Enfant",
      icon: Baby,
      color: "bg-yellow-50 hover:bg-yellow-100",
      iconColor: "text-yellow-600"
    }
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Choisissez une catégorie</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {categories.map((category, index) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${category.color}`}
                onClick={() => onSelectCategory(category.id)}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">
                    <Icon className={`h-12 w-12 ${category.iconColor}`} />
                  </div>
                  <h3 className="font-semibold text-sm">{category.name}</h3>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
