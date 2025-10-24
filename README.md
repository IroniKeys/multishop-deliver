# 🛒 MultiShop Deliver

**Plateforme intelligente de comparaison de prix et de livraison multi-enseignes**

> Faites vos courses au meilleur prix dans tous les supermarchés - livrées en une seule fois !

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)

---

## 📋 Table des matières

- [À propos](#à-propos)
- [Fonctionnalités](#fonctionnalités)
- [Architecture](#architecture)
- [Installation](#installation)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [API Documentation](#api-documentation)
- [Technologies](#technologies)
- [Roadmap](#roadmap)
- [Contribution](#contribution)

---

## 🎯 À propos

MultiShop Deliver est une plateforme web et mobile innovante qui révolutionne la façon dont les consommateurs belges font leurs courses alimentaires.

### Le problème

En Belgique, faire ses courses implique souvent de choisir entre :
- ✅ Prix bas (Aldi, Lidl, Colruyt) mais limité en choix
- ✅ Grande variété (Carrefour, Delhaize) mais plus cher
- ❌ Perte de temps à comparer et visiter plusieurs magasins

### La solution

MultiShop Deliver permet de :
- 🔍 **Comparer** automatiquement les prix dans 6+ enseignes
- 🛒 **Optimiser** votre panier pour minimiser les coûts
- 📦 **Centraliser** les commandes de plusieurs magasins
- 🚚 **Livrer** le tout en une seule fois à domicile
- 💰 **Économiser** jusqu'à 15-20% sur votre budget courses

### Résultat

- **150-200€ d'économies/mois** pour une famille de 4 personnes
- **Plusieurs heures gagnées** par semaine
- **Zéro déplacement** nécessaire
- **Empreinte carbone réduite** grâce aux livraisons mutualisées

---

## ✨ Fonctionnalités

### Pour les Clients

#### 🎯 Comparaison de prix intelligente
- Comparaison automatique entre Colruyt, Carrefour, Delhaize, Aldi, Lidl, Intermarché
- Prise en compte des promotions en temps réel
- Alertes personnalisées sur vos produits favoris
- Historique des prix

#### 🛍️ Panier intelligent
- Optimisation automatique pour minimiser les coûts
- Filtres personnalisés (bio, vegan, local, sans gluten, etc.)
- Gestion des préférences de marques
- Substitutions automatiques en cas de rupture
- Panier récurrent basé sur vos habitudes

#### 💳 Système de paiement sécurisé
- Intégration Stripe
- Dépôt de sécurité de 10%
- Remboursement automatique du surplus
- Crédits de parrainage

#### 🚚 Livraison flexible
- Créneaux horaires personnalisés (1h30)
- Livraison à domicile ou point relais
- Livraison groupée avec voisins (réduction des frais)
- Suivi en temps réel
- Respect de la chaîne du froid (sacs isothermes)

#### 🎁 Programme de fidélité
- **Abonnement Premium** (9,99€/mois) :
  - 1 livraison gratuite/semaine
  - Alertes promotionnelles exclusives
  - Panier pré-rempli automatiquement
  - Accès anticipé aux nouvelles fonctionnalités

- **Parrainage** :
  - 5€ pour le parrain
  - 5€ pour le filleul
  - Crédits cumulables

### Pour les Livreurs/Shoppers

#### 📱 Application dédiée
- Missions disponibles en temps réel
- Acceptation/refus libre
- Itinéraire optimisé automatiquement
- Scanner QR codes des sacs
- Gestion de la chaîne du froid

#### 💵 Rémunération transparente
- **Commande individuelle** :
  - 7€ forfait de base
  - 0,22€/km
  - 0,06€/article
  - 5,50€ bonus si 3+ magasins

- **Commande groupée** :
  - 7€ forfait de base
  - 0,22€/km (partagé)
  - 0,06€/article
  - 5€ bonus si 3+ magasins
  - 7€ bonus pour livraison groupée

- **Objectif** : 12-18€/h selon la mission

### Pour les Administrateurs

#### 📊 Dashboard complet
- Statistiques en temps réel
- Gestion des utilisateurs
- Suivi des commandes
- Analyse des performances
- Gestion des enseignes et produits

---

## 🏗️ Architecture

```
multishop-deliver/
├── src/
│   ├── server/           # Backend API (Express + TypeScript)
│   │   ├── index.ts
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Auth, error handling, logging
│   │   └── utils/        # Business logic
│   │       ├── price-comparator.utils.ts    # Comparaison de prix
│   │       ├── fee-calculator.utils.ts      # Calcul des frais
│   │       ├── route-optimizer.utils.ts     # Optimisation d'itinéraires
│   │       └── auth.utils.ts                # Authentification
│   │
│   ├── app/              # Frontend Next.js
│   │   ├── (client)/     # Interface client
│   │   ├── (shopper)/    # Interface livreur
│   │   ├── (admin)/      # Dashboard admin
│   │   └── api/          # API routes Next.js
│   │
│   ├── components/       # Composants React réutilisables
│   ├── lib/              # Bibliothèques utilitaires
│   ├── hooks/            # React hooks personnalisés
│   ├── store/            # State management (Zustand)
│   └── types/            # TypeScript types
│
├── prisma/
│   ├── schema.prisma     # Schéma de base de données
│   └── seed.ts           # Données de test
│
├── public/               # Assets statiques
└── package.json

```

### Stack Technique

**Backend**
- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Stripe (paiements)

**Frontend**
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Zustand (state management)
- React Query (data fetching)

**DevOps**
- Docker
- GitHub Actions (CI/CD)
- Vercel (frontend hosting)
- Railway/Heroku (backend hosting)

---

## 🚀 Installation

### Prérequis

- Node.js >= 18.0.0
- npm >= 9.0.0
- PostgreSQL >= 14
- Compte Stripe (pour les paiements)
- Google Maps API key (pour les itinéraires)

### 1. Cloner le repository

```bash
git clone https://github.com/IroniKeys/multishop-deliver.git
cd multishop-deliver
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Copier le fichier `.env.example` en `.env` et remplir les valeurs :

```bash
cp .env.example .env
```

Éditer `.env` avec vos propres valeurs :

```env
DATABASE_URL="postgresql://user:password@localhost:5432/multishop_deliver"
JWT_SECRET="your-secret-key"
STRIPE_SECRET_KEY="sk_test_..."
GOOGLE_MAPS_API_KEY="your-api-key"
# ... etc
```

### 4. Configurer la base de données

```bash
# Générer le client Prisma
npm run db:generate

# Créer les tables
npm run db:push

# (Optionnel) Remplir avec des données de test
npm run db:seed
```

### 5. Lancer l'application

**Développement :**

```bash
# Lancer le frontend (Next.js)
npm run dev

# Lancer le backend (Express) dans un autre terminal
npm run api:dev
```

**Production :**

```bash
# Build
npm run build

# Start
npm run start
```

L'application sera accessible à :
- Frontend : http://localhost:3000
- API : http://localhost:4000
- Prisma Studio : http://localhost:5555 (avec `npm run db:studio`)

---

## ⚙️ Configuration

### Variables d'environnement essentielles

| Variable | Description | Exemple |
|----------|-------------|---------|
| `DATABASE_URL` | URL de connexion PostgreSQL | `postgresql://...` |
| `JWT_SECRET` | Clé secrète pour JWT | `random-string` |
| `STRIPE_SECRET_KEY` | Clé secrète Stripe | `sk_test_...` |
| `GOOGLE_MAPS_API_KEY` | Clé API Google Maps | `AIza...` |
| `SMTP_HOST` | Serveur SMTP pour emails | `smtp.gmail.com` |
| `REFERRAL_CREDIT_AMOUNT` | Montant du crédit de parrainage | `5` |
| `PREMIUM_MONTHLY_PRICE` | Prix de l'abonnement Premium | `9.99` |

Voir `.env.example` pour la liste complète.

---

## 📖 Utilisation

### Créer un compte client

1. Accéder à http://localhost:3000
2. Cliquer sur "S'inscrire"
3. Remplir le formulaire (email, mot de passe, nom, téléphone)
4. (Optionnel) Entrer un code de parrainage
5. Valider

### Faire une commande

1. **Explorer le catalogue**
   - Parcourir par catégories (Viande, Fruits & Légumes, etc.)
   - Utiliser la barre de recherche
   - Appliquer des filtres (bio, vegan, local, etc.)

2. **Ajouter au panier**
   - Cliquer sur un produit
   - Voir la comparaison de prix entre enseignes
   - Ajouter au panier

3. **Optimiser le panier**
   - Aller dans le panier
   - Cliquer sur "Optimiser mon panier"
   - Voir les économies réalisées

4. **Commander**
   - Choisir l'adresse de livraison
   - Sélectionner un créneau horaire
   - Payer avec Stripe
   - Recevoir la confirmation

5. **Suivre la livraison**
   - Recevoir une notification quand un livreur accepte
   - Suivre en temps réel
   - Recevoir un code de livraison
   - Confirmer la réception

### Devenir livreur

1. Créer un compte avec le rôle "Shopper"
2. Remplir le profil livreur (véhicule, rayon d'action, etc.)
3. Attendre l'approbation admin
4. Accéder à l'application livreur
5. Accepter des missions
6. Faire les courses et livrer
7. Recevoir la rémunération

---

## 📚 API Documentation

### Authentification

Toutes les routes protégées nécessitent un token JWT dans le header :

```
Authorization: Bearer <token>
```

### Endpoints principaux

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur
- `PUT /api/auth/profile` - Mise à jour profil

#### Produits
- `GET /api/products` - Liste des produits
- `GET /api/products/:id` - Détails d'un produit
- `POST /api/products/:id/favorite` - Ajouter aux favoris
- `GET /api/products/promotions/alerts` - Alertes promo

#### Panier
- `GET /api/cart` - Voir le panier
- `POST /api/cart/items` - Ajouter un article
- `POST /api/cart/optimize` - Optimiser le panier
- `GET /api/cart/summary` - Résumé du panier

#### Commandes
- `POST /api/orders` - Créer une commande
- `GET /api/orders` - Liste des commandes
- `GET /api/orders/:id` - Détails d'une commande
- `POST /api/orders/:id/cancel` - Annuler une commande

#### Livraisons (Shoppers)
- `GET /api/deliveries/available` - Missions disponibles
- `POST /api/deliveries/:id/accept` - Accepter une mission
- `PUT /api/deliveries/:id/status` - Mettre à jour le statut

Voir [API.md](docs/API.md) pour la documentation complète.

---

## 🛠️ Technologies

### Backend
- **Express.js** - Framework web minimaliste
- **TypeScript** - Typage statique
- **Prisma** - ORM moderne pour PostgreSQL
- **JWT** - Authentification sécurisée
- **bcrypt** - Hachage des mots de passe
- **Stripe** - Paiements en ligne
- **Nodemailer** - Envoi d'emails
- **express-validator** - Validation des données
- **helmet** - Sécurité HTTP
- **cors** - Cross-Origin Resource Sharing

### Frontend
- **Next.js 14** - Framework React avec SSR
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Tailwind CSS** - CSS utility-first
- **Framer Motion** - Animations fluides
- **Zustand** - State management léger
- **React Query** - Data fetching et cache
- **React Hook Form** - Gestion de formulaires
- **Zod** - Validation de schémas
- **Axios** - Client HTTP

### DevOps & Outils
- **Docker** - Conteneurisation
- **Prisma Studio** - Interface de gestion BDD
- **ESLint** - Linter JavaScript/TypeScript
- **Prettier** - Formatage de code
- **Jest** - Tests unitaires
- **GitHub Actions** - CI/CD

---

## 🗺️ Roadmap

### Phase 1 - MVP (Actuellement) ✅
- [x] Authentification utilisateurs
- [x] Catalogue de produits
- [x] Comparateur de prix
- [x] Panier intelligent
- [x] Système de commande
- [x] Interface livreur basique
- [x] Calcul des frais
- [x] Programme de parrainage

### Phase 2 - Lancement Liège (3 mois)
- [ ] Intégration Stripe complète
- [ ] Notifications email/SMS
- [ ] Optimisation d'itinéraires avec Google Maps
- [ ] Application mobile (React Native)
- [ ] Tests utilisateurs
- [ ] 100 premières commandes

### Phase 3 - Expansion Belgique (6-12 mois)
- [ ] Casiers réfrigérés automatiques
- [ ] Intégration API Collect&Go
- [ ] Machine Learning pour recommandations
- [ ] Livraison groupée automatique
- [ ] 5 villes belges
- [ ] 500+ clients actifs

### Phase 4 - Europe (18-36 mois)
- [ ] Expansion France
- [ ] Expansion Pays-Bas
- [ ] Multi-langues
- [ ] Partenariats enseignes
- [ ] Dissociation shopper/livreur

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Voici comment contribuer :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

### Guidelines

- Suivre les conventions de code (ESLint + Prettier)
- Écrire des tests pour les nouvelles fonctionnalités
- Documenter les changements dans le README
- Utiliser des commits conventionnels

---

## 📄 License

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👥 Équipe

- **Fondateur & CEO** - Développement initial et vision produit
- **Contributeurs** - Voir [CONTRIBUTORS.md](CONTRIBUTORS.md)

---

## 📞 Contact

- Website : https://multishop-deliver.com
- Email : contact@multishop-deliver.com
- GitHub : https://github.com/IroniKeys/multishop-deliver
- Support : support@multishop-deliver.com

---

## 🙏 Remerciements

- Communauté open source
- Beta testeurs de Liège
- Enseignes partenaires
- Tous les contributeurs

---

<div align="center">

**Fait avec ❤️ en Belgique**

[⬆ Retour en haut](#-multishop-deliver)

</div>
