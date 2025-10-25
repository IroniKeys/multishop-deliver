"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Search, ShoppingCart, TrendingDown, Truck, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HowItWorksSection() {
  const steps = [
    {
      icon: Search,
      title: "1. Recherchez vos produits",
      description: "Parcourez notre catalogue ou utilisez la barre de recherche. Accédez à tous les produits de 6 enseignes en un seul endroit.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: TrendingDown,
      title: "2. Comparez les prix",
      description: "Notre système compare automatiquement les prix entre toutes les enseignes et vous montre où acheter chaque produit au meilleur prix.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: ShoppingCart,
      title: "3. Composez votre panier",
      description: "Ajoutez vos produits au panier. Nous optimisons automatiquement votre sélection pour maximiser vos économies.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: CheckCircle,
      title: "4. Validez votre commande",
      description: "Choisissez votre créneau de livraison, validez votre panier et payez en toute sécurité. Vous voyez immédiatement vos économies !",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: Truck,
      title: "5. Recevez en une fois",
      description: "Nos livreurs récupèrent vos courses dans les différents magasins et vous les livrent en une seule fois, à domicile.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              En 5 étapes simples, faites des économies sans effort
            </p>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className={`${step.bgColor} rounded-2xl p-6 shrink-0`}>
                          <Icon className={`h-10 w-10 ${step.color}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/shop">
              <Button size="lg" className="font-semibold">
                Commencer maintenant - C'est gratuit !
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
