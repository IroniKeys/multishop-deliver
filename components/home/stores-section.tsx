"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card } from "@/components/ui/card"

export function StoresSection() {
  const stores = [
    { name: "Carrefour", logo: "/carrefour-logo.png", color: "#005AA6" },
    { name: "Colruyt", logo: "/colruyt-logo.png", color: "#E30613" },
    { name: "Delhaize", logo: "/delhaize-logo.png", color: "#E30613" },
    { name: "Aldi", logo: "/aldi-logo.png", color: "#009FE3" },
    { name: "Lidl", logo: "/lidl-logo.png", color: "#0050AA" },
    { name: "Intermarché", logo: "/intermarché-logo.png", color: "#E2001A" },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Nos enseignes partenaires
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Accédez à tous les produits de 6 grandes enseignes belges depuis une seule plateforme
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stores.map((store, index) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group">
                <div className="relative h-24 flex items-center justify-center">
                  <Image
                    src={store.logo}
                    alt={store.name}
                    width={120}
                    height={80}
                    className="object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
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
          <div className="inline-flex items-center gap-8 bg-white rounded-full px-8 py-4 shadow-md">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">1000+</div>
              <div className="text-sm text-muted-foreground">Produits disponibles</div>
            </div>
            <div className="h-12 w-px bg-border"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">6</div>
              <div className="text-sm text-muted-foreground">Enseignes partenaires</div>
            </div>
            <div className="h-12 w-px bg-border"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Service disponible</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
