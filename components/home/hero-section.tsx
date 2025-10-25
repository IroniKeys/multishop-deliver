"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingDown, Clock, Truck, Euro } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"

export function HeroSection() {
  const [totalSavings, setTotalSavings] = useState(125840)

  // Simule l'incrémentation des économies en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalSavings(prev => prev + Math.floor(Math.random() * 15))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 md:py-32">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <TrendingDown className="w-4 h-4" />
              Économisez jusqu'à 20% sur vos courses
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Vos courses au{" "}
              <span className="gradient-primary bg-clip-text text-transparent">
                meilleur prix
              </span>
              , livrées en une fois
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Comparez automatiquement les prix entre 6 enseignes belges,
              composez votre panier intelligent et faites-vous livrer.
              Économisez du temps et de l'argent sans bouger de chez vous.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary">15-20%</div>
                <div className="text-sm text-muted-foreground">d'économies</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary">6</div>
                <div className="text-sm text-muted-foreground">enseignes</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary">1</div>
                <div className="text-sm text-muted-foreground">livraison</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto group">
                  Commencer à économiser
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/comment-ca-marche">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Comment ça marche ?
                </Button>
              </Link>
            </div>

            {/* Real-time savings counter */}
            <motion.div
              className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-green-700 font-medium">
                    Économies totales de nos utilisateurs
                  </div>
                  <div className="text-2xl font-bold text-green-600">
                    {totalSavings.toLocaleString('fr-BE')} €
                  </div>
                </div>
                <Euro className="w-8 h-8 text-green-600" />
              </div>
            </motion.div>
          </motion.div>

          {/* Right content - Interactive demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
              <h3 className="text-2xl font-bold mb-6">Exemple de panier optimisé</h3>

              {/* Example products with price comparison */}
              <div className="space-y-4">
                {[
                  { name: "Lait demi-écrémé 1L", best: "Colruyt", price: 1.19, saved: 0.25, stores: ["Colruyt", "Carrefour", "Delhaize"] },
                  { name: "Pain complet 800g", best: "Lidl", price: 1.49, saved: 0.40, stores: ["Lidl", "Aldi", "Carrefour"] },
                  { name: "Tomates 1kg", best: "Aldi", price: 2.29, saved: 0.70, stores: ["Aldi", "Delhaize", "Colruyt"] },
                ].map((product, index) => (
                  <motion.div
                    key={index}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.4 }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-green-600 font-medium">
                          Meilleur prix: {product.best}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">{product.price.toFixed(2)} €</div>
                        <div className="text-xs text-green-600">
                          -{product.saved.toFixed(2)} €
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-1 mt-2">
                      {product.stores.map((store) => (
                        <div
                          key={store}
                          className={`text-xs px-2 py-1 rounded ${
                            store === product.best
                              ? 'bg-green-100 text-green-700 font-medium'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {store}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Total savings */}
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 savings-glow">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm text-green-700">Économies totales</div>
                    <div className="text-2xl font-bold text-green-600">1.35 €</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">vs. un seul magasin</div>
                    <div className="text-xs text-muted-foreground">Sur 3 produits seulement !</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              className="absolute -top-4 -right-4 bg-white rounded-full p-4 shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Clock className="w-6 h-6 text-primary" />
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 bg-white rounded-full p-4 shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
            >
              <Truck className="w-6 h-6 text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  )
}
