'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  ShoppingCart,
  TrendingDown,
  Clock,
  MapPin,
  Users,
  Star,
  ArrowRight,
  Check,
  Gift,
  Sparkles
} from 'lucide-react'

const partenaires = [
  { nom: "Carrefour", logo: "/carrefour-logo.png" },
  { nom: "Colruyt", logo: "/colruyt-logo.png" },
  { nom: "Delhaize", logo: "/delhaize-logo.png" },
  { nom: "Aldi", logo: "/aldi-logo.png" },
  { nom: "Lidl", logo: "/lidl-logo.png" },
  { nom: "Intermarché", logo: "/intermarché-logo.png" },
]

const features = [
  {
    icon: <TrendingDown className="w-6 h-6" />,
    title: "Économisez jusqu'à 20%",
    description: "Notre algorithme compare automatiquement les prix pour vous faire économiser en moyenne 150€/mois"
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Gagnez du temps",
    description: "Plus besoin de visiter plusieurs magasins. Tout est livré en une seule fois à votre domicile"
  },
  {
    icon: <ShoppingCart className="w-6 h-6" />,
    title: "Panier intelligent",
    description: "Optimisation automatique selon vos préférences : bio, local, sans gluten, vegan..."
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Livraison flexible",
    description: "Choisissez votre créneau horaire ou optez pour la livraison groupée avec vos voisins"
  },
]

const temoignages = [
  {
    nom: "Sophie M.",
    ville: "Liège",
    note: 5,
    texte: "J'ai économisé 180€ le mois dernier ! Le comparateur de prix est incroyable. Plus besoin de courir entre 3 magasins."
  },
  {
    nom: "Maxime D.",
    ville: "Namur",
    note: 5,
    texte: "Super service, livraison nickel et surtout je paie vraiment moins cher qu'avant. L'abonnement Premium est rentabilisé en 2 semaines !"
  },
  {
    nom: "Claire B.",
    ville: "Liège",
    note: 5,
    texte: "Parfait pour ma famille de 4 personnes. Les filtres bio et sans gluten sont très pratiques. Je recommande à 100% !"
  },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header / Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <ShoppingCart className="w-8 h-8 text-primary-600" />
              <span className="ml-2 text-2xl font-bold gradient-text">
                MultiShop Deliver
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <Link href="#fonctionnalites" className="text-gray-700 hover:text-primary-600 transition">
                Fonctionnalités
              </Link>
              <Link href="#comment-ca-marche" className="text-gray-700 hover:text-primary-600 transition">
                Comment ça marche
              </Link>
              <Link href="#tarifs" className="text-gray-700 hover:text-primary-600 transition">
                Tarifs
              </Link>
            </div>
            <div className="flex space-x-4">
              <Link href="/login" className="btn btn-ghost">
                Se connecter
              </Link>
              <Link href="/register" className="btn btn-primary">
                S'inscrire
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 bg-primary-100 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-primary-600 mr-2" />
                <span className="text-sm font-medium text-primary-700">
                  Nouveau : -5€ sur votre première commande
                </span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Vos courses au{' '}
                <span className="gradient-text">meilleur prix</span>,
                livrées chez vous
              </h1>

              <p className="text-xl text-gray-600 mb-8">
                Comparez automatiquement les prix dans 6+ supermarchés,
                optimisez votre panier et économisez jusqu'à <strong className="text-green-600">20%</strong> par mois !
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  href="/register"
                  className="btn btn-primary text-lg px-8 py-4 flex items-center justify-center group"
                >
                  Commencer gratuitement
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition" />
                </Link>
                <Link
                  href="#comment-ca-marche"
                  className="btn btn-outline text-lg px-8 py-4"
                >
                  Découvrir comment ça marche
                </Link>
              </div>

              <div className="flex items-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  Sans engagement
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  Livraison en 24h
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  Paiement sécurisé
                </div>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="relative w-full h-[500px] bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl p-8 shadow-2xl">
                {/* Illustration placeholder - remplacer par une vraie image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <ShoppingCart className="w-64 h-64 text-primary-300 opacity-20" />
                </div>
                <div className="relative z-10">
                  <div className="bg-white rounded-xl p-4 shadow-lg mb-4 animate-slide-up">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Votre économie ce mois-ci</span>
                      <TrendingDown className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mt-2">+173,45€</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-lg animate-slide-up" style={{animationDelay: '0.1s'}}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Produits comparés</span>
                      <span className="text-xs text-gray-500">6 enseignes</span>
                    </div>
                    <div className="flex space-x-2">
                      {partenaires.slice(0, 4).map((p, i) => (
                        <div key={i} className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <span className="text-xs font-bold">{p.nom.substring(0, 1)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enseignes partenaires */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold text-gray-900 mb-10">
            Nous comparons les prix dans vos enseignes préférées
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {partenaires.map((p, index) => (
              <div key={index} className="flex justify-center items-center p-4 grayscale hover:grayscale-0 transition duration-300">
                <Image
                  src={p.logo}
                  alt={p.nom}
                  width={100}
                  height={60}
                  className="h-16 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section id="fonctionnalites" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pourquoi choisir MultiShop Deliver ?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une solution tout-en-un pour faire vos courses intelligemment et économiser sans effort
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card product-card text-center"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-primary-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment-ca-marche" className="py-20 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comment ça marche ?
            </h2>
            <p className="text-xl text-gray-600">
              Simple, rapide et efficace en 4 étapes
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Créez votre liste",
                description: "Parcourez notre catalogue ou utilisez la recherche intelligente"
              },
              {
                step: "2",
                title: "Comparez les prix",
                description: "Voyez instantanément les prix dans chaque enseigne avec les promotions"
              },
              {
                step: "3",
                title: "Optimisez automatiquement",
                description: "Notre algorithme sélectionne les meilleurs prix pour vous"
              },
              {
                step: "4",
                title: "Recevez vos courses",
                description: "Livraison groupée à domicile à l'heure de votre choix"
              }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-200"
                       style={{transform: 'translateX(50%)', zIndex: -1}}>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-xl text-gray-600">
              Plus de 500 familles nous font confiance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {temoignages.map((temoignage, index) => (
              <div key={index} className="card">
                <div className="flex items-center mb-4">
                  {[...Array(temoignage.note)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{temoignage.texte}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="ml-3">
                    <p className="font-semibold">{temoignage.nom}</p>
                    <p className="text-sm text-gray-500">{temoignage.ville}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="py-20 bg-gradient-to-br from-primary-50 to-secondary-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choisissez votre formule
            </h2>
            <p className="text-xl text-gray-600">
              Économisez dès votre première commande
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Gratuit */}
            <div className="card bg-white">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Gratuit</h3>
                <div className="text-4xl font-bold text-gray-900">0€<span className="text-lg font-normal text-gray-500">/mois</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Comparaison de prix illimitée",
                  "Panier intelligent",
                  "Livraison à partir de 4,99€",
                  "Alertes promotionnelles",
                  "Programme de parrainage"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register" className="btn btn-outline w-full">
                Commencer gratuitement
              </Link>
            </div>

            {/* Premium */}
            <div className="card bg-gradient-to-br from-primary-600 to-primary-700 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 px-3 py-1 text-xs font-bold rounded-bl-lg">
                POPULAIRE
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Premium</h3>
                <div className="text-4xl font-bold">9,99€<span className="text-lg font-normal opacity-80">/mois</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                {[
                  "Tout du plan Gratuit +",
                  "1 livraison gratuite/semaine",
                  "Alertes promo exclusives",
                  "Panier pré-rempli auto",
                  "Support prioritaire",
                  "Accès anticipé aux nouveautés"
                ].map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="w-5 h-5 text-yellow-400 mr-2 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/register?plan=premium" className="btn bg-white text-primary-600 hover:bg-gray-100 w-full">
                Essayer Premium gratuitement
              </Link>
              <p className="text-xs text-center mt-3 opacity-80">
                Annulation possible à tout moment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Gift className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-4xl font-bold mb-4">
            Prêt(e) à économiser sur vos courses ?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Rejoignez les centaines de familles qui économisent déjà 150€/mois avec MultiShop Deliver
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="btn bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-4">
              Créer mon compte gratuitement
            </Link>
            <Link href="#comment-ca-marche" className="btn border-2 border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8 py-4">
              En savoir plus
            </Link>
          </div>
          <p className="mt-6 text-sm text-gray-400">
            🎁 Code promo : <strong className="text-white">BIENVENUE5</strong> pour -5€ sur votre première commande
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <ShoppingCart className="w-6 h-6 text-primary-400" />
                <span className="ml-2 text-lg font-bold text-white">MultiShop Deliver</span>
              </div>
              <p className="text-sm">
                Vos courses au meilleur prix, livrées chez vous.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Produit</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/fonctionnalites" className="hover:text-white transition">Fonctionnalités</Link></li>
                <li><Link href="/tarifs" className="hover:text-white transition">Tarifs</Link></li>
                <li><Link href="/enseignes" className="hover:text-white transition">Enseignes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Entreprise</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/a-propos" className="hover:text-white transition">À propos</Link></li>
                <li><Link href="/devenir-livreur" className="hover:text-white transition">Devenir livreur</Link></li>
                <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/mentions-legales" className="hover:text-white transition">Mentions légales</Link></li>
                <li><Link href="/cgv" className="hover:text-white transition">CGV</Link></li>
                <li><Link href="/confidentialite" className="hover:text-white transition">Confidentialité</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
            <p>&copy; {new Date().getFullYear()} MultiShop Deliver. Tous droits réservés. Fait avec ❤️ en Belgique.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
