# 🛒 MultiShop Deliver - Plateforme de courses intelligentes

> **Vos courses au meilleur prix, livrées en une fois**

Plateforme web complète permettant de comparer les prix entre 6 enseignes belges (Colruyt, Carrefour, Delhaize, Aldi, Lidl, Intermarché), d'optimiser automatiquement votre panier de courses et de vous faire livrer le tout en une seule fois.

---

## ✨ Fonctionnalités principales

### Pour les clients 🛍️

- **Comparaison de prix en temps réel** entre 6 enseignes belges
- **Panier intelligent** avec optimisation automatique des économies
- **Filtres avancés** : Bio, Local, Sans gluten, Végétarien, etc.
- **Alertes promotionnelles** personnalisées
- **Historique et paniers récurrents**
- **Programme de parrainage** (5€ offerts)
- **Abonnement Premium** (9,99€/mois) :
  - 1 livraison gratuite par semaine
  - Alertes exclusives
  - Support prioritaire
- **Livraison groupée** entre voisins
- **Suivi en temps réel** des commandes
- **Économies jusqu'à 20%** par mois

### Pour les livreurs/shoppers 🚗

- **Application mobile dédiée**
- **Scan QR code** des produits
- **Optimisation des tournées**
- **Rémunération transparente** :
  - 7€ forfait de base
  - + 0,22€/km
  - + 0,06€/article
  - + Bonus multi-magasins (5,5€)
  - + Bonus livraison groupée (7€)
- **Planning flexible**
- **Suivi des revenus**

### Pour les administrateurs 👨‍💼

- **Dashboard complet**
- **Analytics en temps réel**
- **Gestion des enseignes et produits**
- **Gestion des prix et promotions**
- **Suivi des livreurs**
- **Gestion des commandes**

---

## 🚀 Installation

### Prérequis

- Node.js 18+ et npm/yarn
- PostgreSQL 14+
- Compte Stripe (pour les paiements)

### 1. Cloner le projet

\`\`\`bash
git clone <votre-repo>
cd multishop-deliver
\`\`\`

### 2. Installer les dépendances

\`\`\`bash
npm install
# ou
yarn install
\`\`\`

### 3. Configuration de l'environnement

Copiez le fichier `.env.example` vers `.env` et remplissez les valeurs :

\`\`\`bash
cp .env.example .env
\`\`\`

**Variables d'environnement importantes :**

\`\`\`env
# Base de données PostgreSQL
DATABASE_URL="postgresql://utilisateur:motdepasse@localhost:5432/multishop_deliver"

# NextAuth (générez un secret avec: openssl rand -base64 32)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-nextauth-ici"

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
\`\`\`

### 4. Configurer la base de données

\`\`\`bash
# Créer la base de données
createdb multishop_deliver

# Exécuter les migrations Prisma
npx prisma generate
npx prisma db push

# (Optionnel) Seed avec des données de test
npx prisma db seed
\`\`\`

### 5. Lancer le serveur de développement

\`\`\`bash
npm run dev
# ou
yarn dev
\`\`\`

L'application sera accessible sur **http://localhost:3000**

---

## 📁 Structure du projet

\`\`\`
multishop-deliver/
├── app/                          # Pages Next.js 14 (App Router)
│   ├── page.tsx                 # Page d'accueil
│   ├── shop/                    # Shop avec comparateur de prix
│   ├── cart/                    # Panier intelligent
│   ├── dashboard/               # Dashboard client
│   ├── delivery/                # Interface livreur
│   └── admin/                   # Dashboard admin
├── components/                   # Composants React
│   ├── ui/                      # Composants UI réutilisables (shadcn/ui)
│   ├── layout/                  # Header, Footer, Nav
│   ├── home/                    # Composants page d'accueil
│   ├── shop/                    # Composants shop
│   ├── cart/                    # Composants panier
│   ├── dashboard/               # Composants dashboard
│   └── delivery/                # Composants livreur
├── lib/                         # Utilitaires et helpers
│   ├── db.ts                    # Client Prisma
│   └── utils.ts                 # Fonctions utilitaires
├── prisma/                      # Schéma et migrations
│   └── schema.prisma            # Modèles de données
├── public/                      # Assets statiques
│   └── *-logo.png              # Logos des enseignes
└── next.config.js              # Configuration Next.js
\`\`\`

---

## 🎨 Technologies utilisées

### Frontend

- **Next.js 14** - Framework React avec App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - Composants UI
- **Framer Motion** - Animations
- **Radix UI** - Composants accessibles
- **Recharts** - Graphiques
- **Zustand** - State management

### Backend

- **Next.js API Routes** - API backend
- **Prisma** - ORM
- **PostgreSQL** - Base de données
- **NextAuth.js** - Authentification
- **Stripe** - Paiements

---

## 🔧 Scripts disponibles

\`\`\`bash
# Développement
npm run dev              # Lancer le serveur de dev

# Production
npm run build           # Build de production
npm run start           # Lancer en production

# Base de données
npx prisma studio       # Interface graphique Prisma
npx prisma generate     # Générer le client Prisma
npx prisma db push      # Sync schéma avec la DB
npx prisma db seed      # Seed la base de données

# Linting
npm run lint            # Vérifier le code
\`\`\`

---

## 💡 Fonctionnalités à venir

### Phase 1 (MVP) ✅
- [x] Comparateur de prix multi-enseignes
- [x] Panier intelligent avec optimisation
- [x] Système de commande et livraison
- [x] Dashboard client
- [x] Interface livreur
- [x] Programme de parrainage
- [x] Abonnement Premium

### Phase 2 (Court terme)
- [ ] API de scraping des prix en temps réel
- [ ] Intégration APIs enseignes (Collect&Go, Drive)
- [ ] Système de notifications SMS/Push
- [ ] QR codes pour tracking des sacs
- [ ] Application mobile React Native
- [ ] Optimisation routes avec Google Maps API
- [ ] Paiement avec Stripe complet

### Phase 3 (Moyen terme)
- [ ] Casiers réfrigérés intelligents
- [ ] Intelligence artificielle pour recommandations
- [ ] Analyse prédictive des promotions
- [ ] Gamification et badges
- [ ] Programme de fidélité avancé
- [ ] Expansion vers d'autres villes

### Phase 4 (Long terme)
- [ ] Expansion internationale (France, Pays-Bas, Allemagne)
- [ ] Marketplace pour producteurs locaux
- [ ] Service B2B pour professionnels
- [ ] API publique pour partenaires

---

## 📊 Modèle de données

Le schéma Prisma complet se trouve dans `prisma/schema.prisma`.

**Principaux modèles :**

- **User** - Utilisateurs (clients, livreurs, admins)
- **Store** - Enseignes partenaires
- **Product** - Produits
- **ProductPrice** - Prix par enseigne et produit
- **Category** - Catégories de produits
- **Cart** - Paniers (actifs et récurrents)
- **Order** - Commandes
- **Notification** - Notifications et alertes
- **GroupedDelivery** - Livraisons groupées

---

## 🎯 Objectifs business

### Année 1
- 800 clients actifs
- 2 400 commandes/mois
- CA: 55 000€
- Zone: Liège

### Année 2
- 1 400 clients actifs
- 16 656 commandes/an
- CA: 83 280€
- Zone: 5 villes belges

### Année 5
- 4 700 clients actifs
- 56 208 commandes/an
- CA: 281 040€
- Zone: 3+ pays européens

---

## 💰 Modèle économique

### Sources de revenus

1. **Commission par commande** : 4,99€
2. **Abonnement Premium** : 9,99€/mois
3. **Supplément multi-enseignes** : 5€ (>3 magasins)
4. **Publicité partenaires** (à venir)

### Structure des frais de livraison

\`\`\`
Frais = 7€ (base)
      + 0,22€/km
      + 0,06€/article
      + 5,5€ (si ≥3 magasins)
      - 30% (si livraison groupée)
\`\`\`

---

## 👥 Contribuer

Ce projet est privé mais ouvert aux contributions.

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Propriétaire - Tous droits réservés © 2025 MultiShop Deliver

---

## 📞 Contact

- **Email** : contact@multishopdeliver.be
- **Téléphone** : +32 4 123 45 67
- **Adresse** : Liège, Belgique

---

## 🙏 Remerciements

- Toutes les enseignes partenaires
- Les early adopters qui testent la plateforme
- La communauté open-source pour les outils utilisés

---

**Fait avec ❤️ en Belgique 🇧🇪**
