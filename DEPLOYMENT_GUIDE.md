# Guide de Déploiement - Portfolio Dynamique

## 📋 Table des matières

1. [Configuration Supabase](#configuration-supabase)
2. [Installation Locale](#installation-locale)
3. [Déploiement sur Netlify](#déploiement-sur-netlify)
4. [Fonctionnalités Principales](#fonctionnalités-principales)
5. [Dépannage](#dépannage)

---

## 🔧 Configuration Supabase

### Étape 1 : Créer les Tables

1. Accédez à votre projet Supabase
2. Allez dans **SQL Editor**
3. Copiez et exécutez le contenu du fichier `supabase-final-setup.sql`

Cela créera les tables suivantes :
- `visits` - Suivi des visites du portfolio
- `contact_messages` - Messages de contact
- `experience_education` - Expérience et formation
- Et toutes les tables existantes

### Étape 2 : Configurer le Storage

1. Allez dans **Storage** → **Buckets**
2. Créez un bucket nommé `portfolio` (s'il n'existe pas)
3. Configurez les politiques RLS :

```sql
-- Lecture publique
CREATE POLICY "Public Read" ON storage.objects
  FOR SELECT USING (bucket_id = 'portfolio');

-- Upload authentifié
CREATE POLICY "Authenticated Upload" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'portfolio' AND auth.role() = 'authenticated'
  );

-- Suppression authentifiée
CREATE POLICY "Authenticated Delete" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'portfolio' AND auth.role() = 'authenticated'
  );
```

### Étape 3 : Variables d'Environnement

Créez un fichier `.env.local` à la racine du projet :

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Vous trouverez ces valeurs dans **Settings** → **API** de votre projet Supabase.

---

## 💻 Installation Locale

### Prérequis

- Node.js 18+
- npm ou yarn
- Git

### Étapes

```bash
# 1. Cloner le projet
git clone <votre-repo>
cd portfolio

# 2. Installer les dépendances
npm install

# 3. Créer le fichier .env.local
cp .env.example .env.local
# Puis éditer .env.local avec vos clés Supabase

# 4. Démarrer le serveur de développement
npm run dev

# 5. Accéder à l'application
# http://localhost:5173
```

### Accès Admin

- URL : `http://localhost:5173/admin/login`
- Utilisez vos identifiants Supabase Auth

---

## 🚀 Déploiement sur Netlify

### Étape 1 : Préparer le Projet

```bash
# Vérifier que tout fonctionne localement
npm run build
npm run preview
```

### Étape 2 : Connecter à Netlify

1. Allez sur [netlify.com](https://netlify.com)
2. Cliquez sur **Add new site** → **Import an existing project**
3. Connectez votre repository GitHub/GitLab
4. Sélectionnez votre branche (généralement `main`)

### Étape 3 : Configurer les Variables

Dans **Site settings** → **Build & deploy** → **Environment** :

Ajoutez les variables :
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### Étape 4 : Configurer le Build

- **Build command** : `npm run build`
- **Publish directory** : `dist`

### Étape 5 : Déployer

Cliquez sur **Deploy site**. Netlify construira et déploiera automatiquement votre application.

### Étape 6 : Mettre à Jour les URLs

Une fois déployé, mettez à jour :
- Les URLs de partage de projet (elles utiliseront maintenant votre domaine Netlify)
- Les redirects si nécessaire

---

## ✨ Fonctionnalités Principales

### 1. **Admin Panel**

#### Profil
- Modifier vos informations personnelles
- Ajouter/modifier votre photo de profil
- Configurer les liens sociaux

#### À Propos
- Écrire votre biographie
- Ajouter une photo de fond

#### Compétences
- Ajouter/modifier vos compétences
- Organiser par catégories

#### Expérience & Formation
- Ajouter expériences professionnelles
- Ajouter formations académiques
- Télécharger des photos pour chaque entrée
- Marquer comme "En cours"

#### Projets
- Ajouter des projets avec images
- Configurer les liens de téléchargement (Google Drive, Mega)
- Ajouter les technologies utilisées
- Gérer l'ordre d'affichage

#### Portfolio Data
- Ajouter des statistiques ou données supplémentaires

#### Contact
- **Configuration** : Configurer votre email de contact
- **Statistiques** : Voir le nombre total de visites et les visites du jour
- **Messages** : Consulter les messages reçus

### 2. **Portfolio Public**

#### Sections
- **Hero** : Présentation avec photo
- **À propos** : Biographie
- **Compétences** : Vos compétences
- **Expérience & Formation** : Timeline interactive
- **Projets** : Carousel avec détails
- **Données** : Statistiques personnalisées
- **Contact** : Formulaire de contact

#### Fonctionnalités
- **Page de Détail Projet** : Cliquez sur un projet pour voir les détails complets
- **Bouton de Partage** : Copiez le lien du projet pour le partager
- **Téléchargement** : Lien direct vers Google Drive ou Mega
- **Formulaire de Contact** : Les messages sont sauvegardés dans Supabase
- **Suivi des Visites** : Chaque visite est enregistrée

---

## 📊 Suivi des Visites

### Comment ça Fonctionne

1. Chaque fois qu'un visiteur accède à la page d'accueil, une visite est enregistrée
2. Les visites sont stockées dans la table `visits`
3. L'admin panel affiche :
   - **Visites Totales** : Nombre total depuis le début
   - **Visites Aujourd'hui** : Nombre de visites du jour courant

### Données Collectées

- **user_agent** : Navigateur et système d'exploitation du visiteur
- **created_at** : Timestamp de la visite
- **ip_address** : Adresse IP (optionnel, actuellement null)

---

## 📧 Formulaire de Contact

### Configuration

1. Allez dans **Admin Panel** → **Contact** → **Configuration**
2. Entrez votre adresse email
3. Cliquez sur **Sauvegarder**

### Réception des Messages

- Les messages sont stockés dans la table `contact_messages`
- Consultez-les dans **Admin Panel** → **Contact** → **Messages**
- Cliquez sur **Répondre** pour envoyer une réponse par email

---

## 🔐 Sécurité

### Authentification Admin

- Utilisez Supabase Auth pour sécuriser l'accès admin
- Les mots de passe sont hashés et stockés de manière sécurisée
- Les sessions sont gérées par Supabase

### Politiques RLS (Row Level Security)

- Les données publiques (projets, expérience) sont lisibles par tous
- Les données sensibles (messages, stats) sont accessibles uniquement aux administrateurs
- Les uploads sont restreints aux utilisateurs authentifiés

---

## 🐛 Dépannage

### Le formulaire de contact ne fonctionne pas

**Solution** :
1. Vérifiez que la table `contact_messages` existe (exécutez le SQL)
2. Vérifiez que votre email est configuré dans Admin Panel
3. Vérifiez la console du navigateur pour les erreurs

### Les images ne s'affichent pas

**Solution** :
1. Vérifiez que le bucket `portfolio` existe dans Storage
2. Vérifiez les politiques RLS du bucket
3. Vérifiez que l'URL de l'image est correcte dans la base de données

### Les visites ne sont pas comptabilisées

**Solution** :
1. Vérifiez que la table `visits` existe
2. Vérifiez que vous êtes sur la page d'accueil (la visite est trackée au chargement)
3. Vérifiez la console pour les erreurs

### Erreur "Unauthorized" dans l'admin panel

**Solution** :
1. Vérifiez que vous êtes connecté avec un compte Supabase Auth
2. Vérifiez que votre utilisateur a les permissions nécessaires
3. Essayez de vous déconnecter et reconnecter

### Le lien de partage de projet ne fonctionne pas

**Solution** :
1. Vérifiez que la route `/project/:id` est bien configurée dans `App.tsx`
2. Vérifiez que l'ID du projet est correct
3. Vérifiez que le projet existe dans la base de données

---

## 📞 Support

Pour toute question ou problème :

1. Consultez la documentation Supabase : https://supabase.com/docs
2. Consultez la documentation Netlify : https://docs.netlify.com
3. Vérifiez les logs dans la console du navigateur (F12)
4. Vérifiez les logs Supabase dans le dashboard

---

## 🎯 Prochaines Étapes

Après le déploiement :

1. ✅ Configurez votre profil dans l'admin panel
2. ✅ Ajoutez vos projets et images
3. ✅ Configurez votre email de contact
4. ✅ Testez le formulaire de contact
5. ✅ Partagez votre portfolio !

---

**Bonne chance avec votre portfolio ! 🚀**
