# 🚀 Guide de démarrage - MultiShop Deliver

Ce guide vous accompagne pas à pas pour lancer le projet MultiShop Deliver en local.

---

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** >= 18.0.0 ([Télécharger](https://nodejs.org/))
- **npm** >= 9.0.0 (inclus avec Node.js)
- **PostgreSQL** >= 14 ([Télécharger](https://www.postgresql.org/download/))
- **Git** ([Télécharger](https://git-scm.com/))

Vérifiez vos versions :

```bash
node --version  # doit afficher v18.x.x ou supérieur
npm --version   # doit afficher 9.x.x ou supérieur
psql --version  # doit afficher 14.x ou supérieur
```

---

## 🛠️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/IroniKeys/multishop-deliver.git
cd multishop-deliver
```

### 2. Installer les dépendances

```bash
npm install
```

Cela installera toutes les dépendances nécessaires (cela peut prendre quelques minutes).

### 3. Créer la base de données PostgreSQL

Ouvrez un terminal PostgreSQL :

```bash
psql -U postgres
```

Puis créez la base de données :

```sql
CREATE DATABASE multishop_deliver;
\q
```

### 4. Configurer les variables d'environnement

Copiez le fichier `.env.example` en `.env` :

```bash
cp .env.example .env
```

Éditez le fichier `.env` avec vos propres valeurs :

```env
# Base de données
DATABASE_URL="postgresql://postgres:votre_mot_de_passe@localhost:5432/multishop_deliver?schema=public"

# JWT
JWT_SECRET="changez-ceci-par-une-clé-aléatoire-sécurisée"
JWT_EXPIRES_IN="7d"

# Application
NODE_ENV="development"
APP_URL="http://localhost:3000"
API_URL="http://localhost:4000"

# Stripe (optionnel pour le MVP, utilisez les clés de test)
STRIPE_SECRET_KEY="sk_test_votre_clé"
STRIPE_PUBLIC_KEY="pk_test_votre_clé"

# Email (optionnel pour le MVP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="votre.email@gmail.com"
SMTP_PASSWORD="votre_mot_de_passe_app"
EMAIL_FROM="MultiShop Deliver <noreply@multishop-deliver.com>"

# Google Maps (optionnel pour le MVP)
GOOGLE_MAPS_API_KEY="votre_clé_api"
```

**Note importante** : Pour générer une clé secrète JWT sécurisée, utilisez :

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 5. Initialiser la base de données

Générez le client Prisma :

```bash
npm run db:generate
```

Créez les tables dans la base de données :

```bash
npm run db:push
```

Remplissez la base avec des données de test (optionnel mais recommandé) :

```bash
npm run db:seed
```

---

## 🎯 Lancer l'application

### Développement

Vous devez lancer **deux serveurs** en parallèle :

#### Terminal 1 : Frontend (Next.js)

```bash
npm run dev
```

Le frontend sera accessible à : **http://localhost:3000**

#### Terminal 2 : Backend (Express API)

```bash
npm run api:dev
```

L'API sera accessible à : **http://localhost:4000**

### Vérifier que tout fonctionne

1. **Frontend** : Ouvrez http://localhost:3000
   - Vous devriez voir la page d'accueil de MultiShop Deliver

2. **Backend API** : Ouvrez http://localhost:4000/health
   - Vous devriez voir : `{"status":"ok","message":"MultiShop Deliver API is running"}`

3. **Base de données** : Lancez Prisma Studio pour explorer les données
   ```bash
   npm run db:studio
   ```
   - Interface disponible à http://localhost:5555

---

## 🧪 Comptes de test

Si vous avez exécuté `npm run db:seed`, vous aurez accès à ces comptes :

### Client
- **Email** : `client@test.com`
- **Mot de passe** : `password123`

### Livreur/Shopper
- **Email** : `shopper@test.com`
- **Mot de passe** : `password123`

### Admin
- **Email** : `admin@test.com`
- **Mot de passe** : `password123`

---

## 📖 Utilisation

### 1. Créer un compte client

1. Allez sur http://localhost:3000
2. Cliquez sur **"S'inscrire"**
3. Remplissez le formulaire
4. (Optionnel) Utilisez le code de parrainage d'un ami

### 2. Explorer le catalogue

1. Connectez-vous avec votre compte
2. Parcourez les produits par catégories
3. Utilisez les filtres (bio, vegan, local, etc.)
4. Comparez les prix entre enseignes

### 3. Créer un panier

1. Cliquez sur un produit pour voir les détails
2. Cliquez sur **"Ajouter au panier"**
3. Répétez pour d'autres produits
4. Allez dans votre panier

### 4. Optimiser votre panier

1. Dans le panier, cliquez sur **"Optimiser mon panier"**
2. L'algorithme sélectionnera automatiquement les meilleurs prix
3. Vous verrez vos économies en temps réel

### 5. Passer commande

1. Vérifiez votre panier optimisé
2. Cliquez sur **"Valider ma commande"**
3. Renseignez votre adresse de livraison
4. Choisissez un créneau horaire
5. Procédez au paiement (Stripe en mode test)

---

## 🔧 Commandes utiles

```bash
# Frontend Next.js
npm run dev              # Démarrer en mode développement
npm run build            # Build de production
npm run start            # Démarrer en production
npm run lint             # Vérifier le code

# Backend API
npm run api:dev          # Démarrer l'API en mode dev

# Base de données
npm run db:generate      # Générer le client Prisma
npm run db:push          # Créer/mettre à jour les tables
npm run db:migrate       # Créer une migration
npm run db:studio        # Ouvrir Prisma Studio
npm run db:seed          # Remplir avec des données de test

# Tests
npm run test             # Lancer les tests
npm run test:watch       # Tests en mode watch

# Vérification de type
npm run type-check       # Vérifier les types TypeScript
```

---

## 🐛 Résolution de problèmes

### Erreur de connexion à la base de données

**Problème** : `Error: Can't reach database server`

**Solutions** :
1. Vérifiez que PostgreSQL est bien démarré
2. Vérifiez le `DATABASE_URL` dans `.env`
3. Assurez-vous que la base de données `multishop_deliver` existe

```bash
# Sur Linux/Mac
sudo systemctl status postgresql

# Sur Windows
# Services > PostgreSQL

# Vérifier dans psql
psql -U postgres -l
```

### Port déjà utilisé

**Problème** : `Error: listen EADDRINUSE: address already in use :::3000`

**Solutions** :
```bash
# Trouver le processus sur le port 3000
lsof -i :3000  # Linux/Mac
netstat -ano | findstr :3000  # Windows

# Tuer le processus
kill -9 <PID>  # Remplacer <PID> par l'ID du processus
```

### Erreur Prisma Client

**Problème** : `@prisma/client did not initialize yet`

**Solution** :
```bash
npm run db:generate
```

### Modules non trouvés

**Problème** : `Cannot find module 'xyz'`

**Solution** :
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Prochaines étapes

Maintenant que votre environnement est configuré :

1. 📖 Lisez le [README.md](README.md) pour comprendre l'architecture
2. 🎨 Explorez le code dans `src/`
3. 🔌 Consultez la [documentation API](docs/API.md)
4. 🧪 Lancez les tests avec `npm test`
5. 🚀 Commencez à développer !

---

## 🆘 Besoin d'aide ?

- 📧 Email : support@multishop-deliver.com
- 🐛 Issues GitHub : https://github.com/IroniKeys/multishop-deliver/issues
- 📖 Documentation : https://docs.multishop-deliver.com

---

## 🎉 Félicitations !

Vous avez maintenant un environnement MultiShop Deliver fonctionnel en local. Bon développement ! 🚀
