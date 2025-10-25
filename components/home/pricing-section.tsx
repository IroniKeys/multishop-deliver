"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export function PricingSection() {
  const plans = [
    {
      name: "Gratuit",
      price: "0",
      description: "Parfait pour commencer",
      features: [
        "Accès à toutes les enseignes",
        "Comparaison de prix en temps réel",
        "Panier intelligent",
        "Frais de livraison standards",
        "Alertes promotionnelles de base",
        "Historique des commandes"
      ],
      cta: "Commencer gratuitement",
      popular: false
    },
    {
      name: "Premium",
      price: "9.99",
      description: "Le meilleur rapport qualité-prix",
      features: [
        "Tout du plan Gratuit",
        "1 livraison gratuite par semaine",
        "Alertes promotionnelles exclusives",
        "Panier pré-rempli automatique",
        "Accès prioritaire aux créneaux",
        "Filtres avancés (bio, local, etc.)",
        "Support client prioritaire",
        "Suivi des économies détaillé"
      ],
      cta: "Essayer Premium",
      popular: true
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
              Choisissez votre formule
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Commencez gratuitement ou passez Premium pour encore plus d'avantages
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className={`relative h-full ${
                plan.popular
                  ? 'border-primary border-2 shadow-2xl transform scale-105'
                  : 'shadow-lg'
              }`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-primary text-white px-4 py-1 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-white" />
                      Le plus populaire
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                  <div className="mt-6">
                    <span className="text-5xl font-bold">{plan.price}€</span>
                    <span className="text-muted-foreground">/mois</span>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href={plan.popular ? "/premium" : "/shop"} className="block">
                    <Button
                      className="w-full"
                      size="lg"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground">
            Avec le plan Premium, vous économisez en moyenne <span className="font-bold text-primary">25€ par mois</span> sur vos courses.
            <br />
            L'abonnement est donc rentabilisé dès la première semaine ! 🎉
          </p>
        </motion.div>
      </div>
    </section>
  )
}
