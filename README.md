# Portfolio Dynamique

Un portfolio personnel moderne et dynamique construit avec **Next.js**, **Supabase** et **Netlify**. Le contenu est géré via un panneau d'administration sécurisé sans nécessiter de redéploiement.

## 🎯 Fonctionnalités

- **Portfolio Dynamique** : Toutes les données sont stockées dans Supabase et mises à jour en temps réel
- **Panneau d'Administration** : Interface sécurisée pour gérer le contenu
- **Gestion d'Images** : Upload direct vers Supabase Storage
- **Authentification** : Sécurisée avec Supabase Auth
- **Design Responsive** : Adapté à tous les appareils
- **Déploiement Gratuit** : Netlify + Supabase (tier gratuit)

## 📋 Sections du Portfolio

- **Profil** : Nom, titre, introduction, photo, liens sociaux
- **À propos** : Description personnelle
- **Compétences** : Organisées par catégories (Développement, Analyse de Données, Outils)
- **Projets** : Avec images, descriptions et liens
- **Portfolio Data** : Analyses et visualisations de données
- **Contact** : Formulaire et informations de contact

## 🚀 Installation et Configuration

### 1. Prérequis

- Node.js 22+
- pnpm 10+
- Compte Supabase gratuit
- Compte Netlify gratuit

### 2. Configuration Supabase

1. Créez un projet sur [Supabase](https://supabase.com)
2. Allez dans **SQL Editor** et exécutez le script `supabase-setup.sql`
3. Configurez l'authentification :
   - Allez dans **Authentication → Providers**
   - Activez **Email** (pour l'admin)
4. Créez un bucket Storage :
   - Allez dans **Storage**
   - Créez un bucket nommé `portfolio`
   - Configurez les permissions publiques pour les lectures

### 3. Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet :

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Trouvez ces valeurs dans **Supabase → Settings → API**

### 4. Installation Locale

```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev

# Le site sera accessible à http://localhost:3000
```

## 👨‍💻 Utilisation du Panneau d'Administration

1. Accédez à `/admin` ou cliquez sur le bouton "Admin" dans le header
2. Connectez-vous avec votre email Supabase
3. Gérez les sections :
   - **Profil** : Modifiez vos informations personnelles
   - **À propos** : Écrivez votre description
   - **Compétences** : Ajoutez/supprimez des compétences
   - **Projets** : Créez des projets avec images
   - **Portfolio Data** : Ajoutez des analyses
   - **Contact** : Mettez à jour vos informations de contact

## 🌐 Déploiement sur Netlify

### Méthode 1 : Via GitHub (Recommandé)

1. Poussez votre code sur GitHub
2. Allez sur [Netlify](https://netlify.com)
3. Cliquez sur "New site from Git"
4. Sélectionnez votre repository
5. Configurez les variables d'environnement :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Cliquez sur "Deploy"

### Méthode 2 : Déploiement Manual

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Build le projet
pnpm build

# Déployer
netlify deploy --prod
```

## 🔒 Sécurité

- **RLS (Row Level Security)** : Les données sont protégées au niveau de la base de données
- **Authentification** : Seuls les utilisateurs authentifiés peuvent modifier le contenu
- **Clé Anon** : La clé publique est utilisée uniquement pour les lectures
- **HTTPS** : Tous les appels API sont chiffrés

## 📊 Structure de la Base de Données

### Tables Supabase

| Table | Champs | Description |
|-------|--------|-------------|
| `profile` | name, title, intro, photo_url, github_link, linkedin_link, cv_link | Informations du profil |
| `about` | content | Description "À propos" |
| `skills` | category, skill | Compétences organisées par catégories |
| `projects` | title, description, tech, image_url, github_link, demo_link | Projets |
| `data_projects` | title, description, notebook_link, dashboard_link, image_url | Analyses de données |
| `contact_info` | email, linkedin_link, github_link | Informations de contact |

## 🛠️ Technologie

- **Frontend** : React 19 + TypeScript + Tailwind CSS
- **Backend** : Express.js + tRPC
- **Base de Données** : Supabase (PostgreSQL)
- **Stockage** : Supabase Storage (S3)
- **Authentification** : Supabase Auth
- **Déploiement** : Netlify
- **Build Tool** : Vite

## 📝 Scripts Disponibles

```bash
# Développement
pnpm dev

# Build pour production
pnpm build

# Démarrer le serveur de production
pnpm start

# Tests
pnpm test

# Vérifier les types TypeScript
pnpm check

# Formater le code
pnpm format
```

## 🐛 Dépannage

### "Cannot connect to Supabase"
- Vérifiez que `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` sont correctement configurés
- Vérifiez que votre projet Supabase est actif

### "Images ne s'affichent pas"
- Vérifiez que le bucket `portfolio` existe dans Supabase Storage
- Vérifiez les permissions publiques du bucket

### "Admin login ne fonctionne pas"
- Vérifiez que l'authentification Email est activée dans Supabase
- Vérifiez que vous avez créé un utilisateur dans Supabase Auth

## 📞 Support

Pour toute question ou problème, consultez la [documentation Supabase](https://supabase.com/docs) ou la [documentation Netlify](https://docs.netlify.com).

## 📄 Licence

MIT - Libre d'utilisation
