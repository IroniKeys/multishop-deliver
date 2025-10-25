# 🚀 Guide d'installation - MultiShop Deliver

Ce guide vous accompagne étape par étape pour installer et lancer MultiShop Deliver sur votre machine.

---

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 18 ou supérieure) - [Télécharger](https://nodejs.org/)
- **npm** ou **yarn** (inclus avec Node.js)
- **PostgreSQL** (version 14 ou supérieure) - [Télécharger](https://www.postgresql.org/download/)
- **Git** - [Télécharger](https://git-scm.com/)

### Vérifier les installations

```bash
node --version    # Doit afficher v18.x.x ou supérieur
npm --version     # Doit afficher 9.x.x ou supérieur
psql --version    # Doit afficher 14.x ou supérieur
```

---

## 📥 Installation

### Étape 1 : Cloner le projet

```bash
git clone <url-du-repo>
cd multishop-deliver
```

### Étape 2 : Installer les dépendances

```bash
npm install
# ou
yarn install
```

Cette commande va installer toutes les dépendances nécessaires (Next.js, Prisma, Tailwind, etc.).

---

## 🗄️ Configuration de la base de données

### Étape 1 : Créer la base de données PostgreSQL

**Option A : Via la ligne de commande**

```bash
# Se connecter à PostgreSQL
psql -U postgres

# Créer la base de données
CREATE DATABASE multishop_deliver;

# Créer un utilisateur (optionnel)
CREATE USER multishop_user WITH PASSWORD 'votre_mot_de_passe';

# Donner les permissions
GRANT ALL PRIVILEGES ON DATABASE multishop_deliver TO multishop_user;

# Quitter
\q
```

**Option B : Via pgAdmin**

1. Ouvrez pgAdmin
2. Clic droit sur "Databases" → "Create" → "Database..."
3. Nom: `multishop_deliver`
4. Cliquez sur "Save"

### Étape 2 : Configurer l'URL de connexion

Modifiez le fichier `.env` (créé à l'étape suivante) avec vos informations de connexion :

```env
DATABASE_URL="postgresql://utilisateur:motdepasse@localhost:5432/multishop_deliver"
```

Exemples :
- Avec utilisateur par défaut : `postgresql://postgres:postgres@localhost:5432/multishop_deliver`
- Avec utilisateur personnalisé : `postgresql://multishop_user:votre_mot_de_passe@localhost:5432/multishop_deliver`

---

## ⚙️ Configuration de l'environnement

### Étape 1 : Créer le fichier .env

```bash
cp .env.example .env
```

### Étape 2 : Remplir les variables d'environnement

Ouvrez le fichier `.env` et remplissez les variables suivantes :

#### Configuration de base (OBLIGATOIRE)

```env
# Base de données PostgreSQL
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/multishop_deliver"

# NextAuth - Générez un secret sécurisé
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-nextauth-très-sécurisé"

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Comment générer NEXTAUTH_SECRET :**

```bash
# Sur Linux/Mac
openssl rand -base64 32

# Sur Windows (PowerShell)
-join ((65..90) + (97..122) | Get-Random -Count 32 | % {[char]$_})

# Ou utilisez un générateur en ligne
# https://generate-secret.vercel.app/32
```

#### Configuration Stripe (OPTIONNEL - pour les paiements)

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

Pour obtenir vos clés Stripe :
1. Créez un compte sur [stripe.com](https://stripe.com)
2. Allez dans "Developers" → "API keys"
3. Copiez les clés de test

#### Configuration Email/SMS (OPTIONNEL - pour les notifications)

```env
# Email (exemple avec Gmail)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="votre-email@gmail.com"
SMTP_PASSWORD="votre-mot-de-passe-app"

# SMS (avec Twilio)
TWILIO_ACCOUNT_SID="ACxxxx..."
TWILIO_AUTH_TOKEN="xxxx..."
TWILIO_PHONE_NUMBER="+32..."
```

---

## 🔨 Initialiser Prisma et la base de données

### Étape 1 : Générer le client Prisma

```bash
npx prisma generate
```

### Étape 2 : Créer les tables dans la base de données

```bash
npx prisma db push
```

Cette commande va créer toutes les tables nécessaires dans votre base de données selon le schéma défini dans `prisma/schema.prisma`.

### Étape 3 : (Optionnel) Vérifier avec Prisma Studio

```bash
npx prisma studio
```

Cela ouvrira une interface graphique à http://localhost:5555 où vous pouvez voir toutes vos tables.

---

## 🎨 Lancer l'application

### En mode développement

```bash
npm run dev
# ou
yarn dev
```

L'application sera accessible sur **http://localhost:3000** 🎉

### En mode production

```bash
# Build de l'application
npm run build

# Lancer en production
npm run start
```

---

## 🧪 Tester l'installation

### 1. Page d'accueil
Ouvrez http://localhost:3000 - Vous devriez voir la page d'accueil avec le hero, les fonctionnalités, etc.

### 2. Page Shop
Allez sur http://localhost:3000/shop - Vous devriez voir les catégories de produits

### 3. Page Panier
Allez sur http://localhost:3000/cart - Vous devriez voir le panier (vide ou avec des articles de démo)

### 4. Dashboard
Allez sur http://localhost:3000/dashboard - Vous devriez voir le dashboard utilisateur

---

## 🐛 Résolution des problèmes courants

### Problème : Erreur de connexion à la base de données

**Symptôme :** `Error: Can't reach database server at localhost:5432`

**Solutions :**
1. Vérifiez que PostgreSQL est bien démarré :
   ```bash
   # Sur Linux
   sudo systemctl status postgresql

   # Sur Mac
   brew services list

   # Sur Windows
   # Vérifiez dans les Services Windows
   ```

2. Vérifiez que le port 5432 est bien utilisé par PostgreSQL
3. Vérifiez vos identifiants dans le fichier `.env`

### Problème : Module not found

**Symptôme :** `Error: Cannot find module 'xxx'`

**Solution :**
```bash
# Supprimez node_modules et le cache
rm -rf node_modules
rm -rf .next

# Réinstallez les dépendances
npm install

# Relancez
npm run dev
```

### Problème : Prisma client not generated

**Symptôme :** `@prisma/client did not initialize yet`

**Solution :**
```bash
npx prisma generate
npm run dev
```

### Problème : Port 3000 déjà utilisé

**Symptôme :** `Error: Port 3000 is already in use`

**Solutions :**
1. Arrêtez l'autre processus utilisant le port 3000
2. Ou changez le port :
   ```bash
   PORT=3001 npm run dev
   ```

---

## 📊 Prochaines étapes

### Ajouter des données de test

Pour tester l'application avec des données réelles, vous pouvez :

1. **Créer un fichier seed** :
   Créez `prisma/seed.ts` pour insérer des données de test

2. **Lancer le seed** :
   ```bash
   npx prisma db seed
   ```

### Configurer l'authentification

1. Créez les routes d'authentification dans `app/api/auth/[...nextauth]/route.ts`
2. Configurez les providers (Google, Email, etc.)

### Intégrer Stripe

1. Créez un compte Stripe
2. Configurez les webhooks
3. Implémentez le checkout

---

## 📚 Structure des fichiers importants

```
multishop-deliver/
├── .env                    # Variables d'environnement (À CRÉER)
├── .env.example            # Exemple de variables
├── package.json            # Dépendances
├── next.config.js          # Configuration Next.js
├── tailwind.config.ts      # Configuration Tailwind
├── tsconfig.json           # Configuration TypeScript
├── prisma/
│   └── schema.prisma       # Schéma de base de données
├── app/                    # Pages de l'application
│   ├── page.tsx           # Page d'accueil
│   ├── shop/              # Page shop
│   ├── cart/              # Page panier
│   └── dashboard/         # Dashboard
├── components/             # Composants React
│   ├── ui/                # Composants UI réutilisables
│   ├── layout/            # Header, Footer
│   ├── home/              # Composants homepage
│   └── shop/              # Composants shop
└── lib/                   # Utilitaires
    ├── db.ts              # Client Prisma
    └── utils.ts           # Fonctions utils
```

---

## 🆘 Besoin d'aide ?

- 📖 **Documentation Next.js** : https://nextjs.org/docs
- 📖 **Documentation Prisma** : https://www.prisma.io/docs
- 📖 **Documentation Tailwind** : https://tailwindcss.com/docs

---

## ✅ Checklist d'installation

- [ ] Node.js 18+ installé
- [ ] PostgreSQL 14+ installé
- [ ] Dépendances npm installées (`npm install`)
- [ ] Base de données PostgreSQL créée
- [ ] Fichier `.env` créé et configuré
- [ ] Prisma généré (`npx prisma generate`)
- [ ] Tables créées (`npx prisma db push`)
- [ ] Application lancée (`npm run dev`)
- [ ] Page d'accueil accessible (http://localhost:3000)

---

**Bravo ! 🎉 Vous êtes prêt à utiliser MultiShop Deliver !**

Si vous rencontrez des problèmes, n'hésitez pas à consulter la documentation ou à ouvrir une issue sur GitHub.
