# Guide d'Installation Supabase

Ce guide vous aidera à configurer Supabase pour votre portfolio dynamique.

## 🚀 Étapes d'Installation

### 1. Créer un Projet Supabase

1. Allez sur [https://supabase.com](https://supabase.com)
2. Cliquez sur **"Start your project"** ou connectez-vous si vous avez déjà un compte
3. Créez un nouveau projet :
   - Nom du projet : `portfolio-dynamique` (ou votre choix)
   - Mot de passe de base de données : Générez un mot de passe sécurisé
   - Région : Choisissez la plus proche de vous
4. Attendez que le projet soit créé (2-3 minutes)

### 2. Obtenir vos Identifiants

1. Allez dans **Settings → API**
2. Copiez et notez :
   - **Project URL** : `https://xxxxx.supabase.co`
   - **anon public key** : `eyJhbGc...` (commence par `eyJ`)
3. Créez un fichier `.env.local` à la racine du projet :

```env
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

### 3. Créer les Tables

1. Allez dans **SQL Editor** (dans le menu de gauche)
2. Cliquez sur **"New Query"**
3. Copiez le contenu du fichier `supabase-setup.sql`
4. Collez-le dans l'éditeur SQL
5. Cliquez sur **"Run"** (ou Ctrl+Enter)
6. Attendez que le script se termine (vous verrez "Success" en bas)

### 4. Configurer Supabase Storage

1. Allez dans **Storage** (dans le menu de gauche)
2. Cliquez sur **"Create a new bucket"**
3. Nommez-le `portfolio`
4. Décochez **"Private bucket"** pour le rendre public
5. Cliquez sur **"Create bucket"**

### 5. Configurer l'Authentification

1. Allez dans **Authentication → Providers**
2. Vérifiez que **Email** est activé (il l'est par défaut)
3. Allez dans **Authentication → Users**
4. Cliquez sur **"Invite user"**
5. Entrez votre email et cliquez sur **"Send invite"**
6. Vérifiez votre email et créez votre mot de passe

### 6. Configurer les Politiques RLS

Les politiques RLS ont déjà été créées par le script SQL, mais vérifiez-les :

1. Allez dans **Authentication → Policies**
2. Vous devriez voir les politiques pour chaque table :
   - Lectures publiques (tout le monde peut lire)
   - Écritures authentifiées (seuls les utilisateurs connectés peuvent modifier)

## ✅ Vérification

Après avoir complété ces étapes :

1. Démarrez le serveur local : `pnpm dev`
2. Allez sur `http://localhost:3000`
3. Vous devriez voir le portfolio avec les données d'exemple
4. Cliquez sur **"Admin"** et connectez-vous avec votre email
5. Vous devriez pouvoir gérer le contenu

## 🐛 Dépannage

### "Erreur de connexion Supabase"
- Vérifiez que `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` sont corrects
- Redémarrez le serveur local après avoir modifié `.env.local`

### "Pas de données affichées"
- Vérifiez que le script SQL a été exécuté avec succès
- Allez dans **Table Editor** et vérifiez que les tables existent
- Vérifiez que les données d'exemple sont présentes

### "Impossible de se connecter à l'admin"
- Vérifiez que vous avez créé un utilisateur dans **Authentication → Users**
- Vérifiez que l'authentification Email est activée
- Essayez de réinitialiser votre mot de passe

### "Les images ne s'affichent pas"
- Vérifiez que le bucket `portfolio` existe
- Vérifiez que le bucket n'est pas privé
- Vérifiez que vous avez les permissions de lecture publique

## 📚 Ressources Utiles

- [Documentation Supabase](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Storage](https://supabase.com/docs/guides/storage)
- [Supabase RLS](https://supabase.com/docs/guides/auth/row-level-security)

## 🔒 Sécurité

- Ne partagez jamais votre `VITE_SUPABASE_ANON_KEY` publiquement
- Utilisez une clé différente (service_role) pour les opérations côté serveur (non utilisée ici)
- Les politiques RLS protègent vos données au niveau de la base de données
- Seuls les utilisateurs authentifiés peuvent modifier le contenu
