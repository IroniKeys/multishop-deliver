import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MultiShop Deliver - Courses au meilleur prix, livrées chez vous',
  description: 'Comparez les prix dans tous les supermarchés (Colruyt, Carrefour, Delhaize, Aldi, Lidl...) et faites-vous livrer en une seule fois. Économisez jusqu\'à 20% sur vos courses !',
  keywords: 'courses, livraison, comparateur de prix, supermarché, Belgique, Liège, économies',
  authors: [{ name: 'MultiShop Deliver' }],
  openGraph: {
    title: 'MultiShop Deliver - Courses au meilleur prix',
    description: 'Économisez jusqu\'à 20% sur vos courses en comparant automatiquement les prix entre enseignes',
    type: 'website',
    locale: 'fr_BE',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
