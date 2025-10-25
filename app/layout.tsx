import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MultiShop Deliver - Vos courses au meilleur prix, livrées en une fois",
  description: "Comparez les prix entre Colruyt, Carrefour, Lidl, Aldi, Delhaize et Intermarché. Économisez jusqu'à 20% sur vos courses et faites-vous livrer en une seule fois.",
  keywords: ["courses", "belgique", "livraison", "économies", "comparateur prix", "colruyt", "carrefour", "lidl", "aldi", "delhaize"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
