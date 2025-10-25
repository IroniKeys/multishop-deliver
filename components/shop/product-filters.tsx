"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, X } from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Image from "next/image"

interface ProductFiltersProps {
  filters: any
  onFiltersChange: (filters: any) => void
  onBack: () => void
}

export function ProductFilters({ filters, onFiltersChange, onBack }: ProductFiltersProps) {
  const stores = [
    { id: "colruyt", name: "Colruyt", logo: "/colruyt-logo.png" },
    { id: "carrefour", name: "Carrefour", logo: "/carrefour-logo.png" },
    { id: "delhaize", name: "Delhaize", logo: "/delhaize-logo.png" },
    { id: "aldi", name: "Aldi", logo: "/aldi-logo.png" },
    { id: "lidl", name: "Lidl", logo: "/lidl-logo.png" },
    { id: "intermarche", name: "Intermarché", logo: "/intermarché-logo.png" },
  ]

  const dietaryOptions = [
    { id: "bio", label: "Bio" },
    { id: "local", label: "Local" },
    { id: "vegan", label: "Végétarien/Vegan" },
    { id: "gluten-free", label: "Sans gluten" },
    { id: "lactose-free", label: "Sans lactose" },
  ]

  const sortOptions = [
    { id: "best-price", label: "Meilleur prix" },
    { id: "discount", label: "Plus de réduction" },
    { id: "popular", label: "Les plus populaires" },
    { id: "name", label: "Nom A-Z" },
  ]

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Button
        variant="outline"
        className="w-full"
        onClick={onBack}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Retour aux catégories
      </Button>

      {/* Stores filter */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Enseignes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {stores.map((store) => (
            <div key={store.id} className="flex items-center space-x-3">
              <Checkbox
                id={store.id}
                checked={filters.stores.includes(store.id)}
                onCheckedChange={(checked) => {
                  const newStores = checked
                    ? [...filters.stores, store.id]
                    : filters.stores.filter((s: string) => s !== store.id)
                  onFiltersChange({ ...filters, stores: newStores })
                }}
              />
              <Label htmlFor={store.id} className="flex items-center gap-2 cursor-pointer flex-1">
                <div className="relative h-6 w-12">
                  <Image
                    src={store.logo}
                    alt={store.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-sm">{store.name}</span>
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Price range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Prix</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            min={0}
            max={100}
            step={1}
            value={filters.priceRange}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, priceRange: value })
            }
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{filters.priceRange[0]} €</span>
            <span>{filters.priceRange[1]} €</span>
          </div>
        </CardContent>
      </Card>

      {/* Dietary preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Préférences</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {dietaryOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox
                id={option.id}
                checked={filters.dietary.includes(option.id)}
                onCheckedChange={(checked) => {
                  const newDietary = checked
                    ? [...filters.dietary, option.id]
                    : filters.dietary.filter((d: string) => d !== option.id)
                  onFiltersChange({ ...filters, dietary: newDietary })
                }}
              />
              <Label htmlFor={option.id} className="cursor-pointer text-sm">
                {option.label}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Promotions only */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="promo-only"
              checked={filters.onlyPromo}
              onCheckedChange={(checked) =>
                onFiltersChange({ ...filters, onlyPromo: checked })
              }
            />
            <Label htmlFor="promo-only" className="cursor-pointer">
              <div className="flex items-center gap-2">
                <span>Promotions uniquement</span>
                <Badge variant="destructive" className="text-xs">
                  -25%
                </Badge>
              </div>
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Sort by */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Trier par</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={filters.sortBy}
            onValueChange={(value) =>
              onFiltersChange({ ...filters, sortBy: value })
            }
          >
            {sortOptions.map((option) => (
              <div key={option.id} className="flex items-center space-x-2">
                <RadioGroupItem value={option.id} id={option.id} />
                <Label htmlFor={option.id} className="cursor-pointer text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Reset filters */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() =>
          onFiltersChange({
            stores: [],
            priceRange: [0, 100],
            dietary: [],
            onlyPromo: false,
            sortBy: 'best-price'
          })
        }
      >
        <X className="mr-2 h-4 w-4" />
        Réinitialiser les filtres
      </Button>
    </div>
  )
}
