"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import {
  TrendingDown,
  Clock,
  Truck,
  ShoppingCart,
  Bell,
  Users,
  Award,
  Leaf,
  Sparkles,
  ChartBar,
  Calendar,
  Gift
} from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: TrendingDown,
      title: "Économies garanties",
      description: "Jusqu'à 20% d'économies sur votre panier mensuel en comparant automatiquement les prix entre 6 enseignes.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: ShoppingCart,
      title: "Panier intelligent",
      description: "Optimisation automatique de votre panier selon vos préférences, votre budget et les promotions en cours.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Truck,
      title: "Livraison unique",
      description: "Recevez tous vos produits en une seule livraison, même s'ils viennent de plusieurs magasins différents.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: Clock,
      title: "Gain de temps",
      description: "Plus besoin de courir entre les magasins. Commandez en 5 minutes, recevez en 1 livraison.",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      icon: Bell,
      title: "Alertes promos",
      description: "Recevez des notifications intelligentes quand vos produits favoris sont en promotion.",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      icon: Users,
      title: "Livraison groupée",
      description: "Partagez une livraison avec vos voisins et divisez les frais de transport.",
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    },
    {
      icon: Calendar,
      title: "Paniers récurrents",
      description: "Sauvegardez vos paniers habituels et recommandez en un clic chaque semaine.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      icon: ChartBar,
      title: "Suivi des économies",
      description: "Visualisez vos économies cumulées et comparez avec vos habitudes précédentes.",
      color: "text-cyan-600",
      bgColor: "bg-cyan-50"
    },
    {
      icon: Gift,
      title: "Programme de parrainage",
      description: "Invitez vos amis et gagnez 5€ de crédit à chaque inscription via votre code.",
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: Award,
      title: "Abonnement Premium",
      description: "1 livraison gratuite par semaine + alertes exclusives pour seulement 9,99€/mois.",
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      icon: Leaf,
      title: "Éco-responsable",
      description: "Réduisez votre empreinte carbone en mutualisant les livraisons et limitant vos déplacements.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Sparkles,
      title: "Filtres avancés",
      description: "Bio, local, sans gluten, végétarien... Personnalisez votre panier selon vos convictions.",
      color: "text-violet-600",
      bgColor: "bg-violet-50"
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
              Pourquoi choisir MultiShop Deliver ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une plateforme complète qui révolutionne votre façon de faire vos courses
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className={`${feature.bgColor} rounded-lg p-3 w-fit mb-4`}>
                      <Icon className={`h-6 w-6 ${feature.color}`} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
