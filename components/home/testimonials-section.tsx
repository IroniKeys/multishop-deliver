"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sophie Dupont",
      location: "Liège",
      role: "Maman de 2 enfants",
      rating: 5,
      text: "J'ai économisé plus de 150€ le mois dernier ! Et je ne perds plus 2h par semaine à faire les courses. Service incroyable.",
      savings: 150,
      avatar: "SD"
    },
    {
      name: "Marc Dubois",
      location: "Bruxelles",
      role: "Étudiant",
      rating: 5,
      text: "Avec mon budget étudiant, chaque euro compte. MultiShop Deliver me permet de manger correctement sans me ruiner. Top !",
      savings: 45,
      avatar: "MD"
    },
    {
      name: "Julie Martin",
      location: "Namur",
      role: "Professionnelle",
      rating: 5,
      text: "Entre le boulot et la famille, je n'avais plus le temps de courir les magasins. Maintenant tout est livré, et en plus c'est moins cher !",
      savings: 98,
      avatar: "JM"
    },
    {
      name: "Pierre Lefebvre",
      location: "Charleroi",
      role: "Retraité",
      rating: 5,
      text: "À mon âge, porter les courses devient difficile. Ce service est parfait : je choisis tranquillement et tout arrive chez moi.",
      savings: 67,
      avatar: "PL"
    },
    {
      name: "Émilie Dubois",
      location: "Liège",
      role: "Famille de 4",
      rating: 5,
      text: "Les promotions ciblées sont géniales ! Je reçois des alertes sur nos produits préférés. On a divisé notre budget courses par presque 2.",
      savings: 220,
      avatar: "ED"
    },
    {
      name: "Thomas Renard",
      location: "Louvain",
      role: "Jeune actif",
      rating: 5,
      text: "L'app est super intuitive. En 5 minutes mon panier est prêt, optimisé, et livré le lendemain. Plus jamais sans !",
      savings: 73,
      avatar: "TR"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ils ont adopté MultiShop Deliver
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des milliers de familles belges font déjà des économies
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <Quote className="h-10 w-10 text-primary/20 mb-4" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Savings badge */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                    <div className="text-sm text-green-700">Économies mensuelles</div>
                    <div className="text-2xl font-bold text-green-600">
                      {testimonial.savings} €
                    </div>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {testimonial.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role} • {testimonial.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
