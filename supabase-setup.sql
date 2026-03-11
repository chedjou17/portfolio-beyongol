-- ============================================================================
-- Portfolio Dynamique - Supabase SQL Schema
-- ============================================================================
-- Exécutez ce script dans l'éditeur SQL de Supabase pour créer toutes les tables
-- ============================================================================

-- 1. Table Profile (Profil personnel)
CREATE TABLE IF NOT EXISTS profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  intro TEXT NOT NULL,
  photo_url VARCHAR(500),
  github_link VARCHAR(500),
  linkedin_link VARCHAR(500),
  cv_link VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Table About (À propos de moi)
CREATE TABLE IF NOT EXISTS about (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Table Skills (Compétences)
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category VARCHAR(100) NOT NULL,
  skill VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Table Projects (Projets)
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  tech VARCHAR(500) NOT NULL,
  image_url VARCHAR(500),
  github_link VARCHAR(500),
  demo_link VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Table Data Projects (Portfolio Data - Analyses)
CREATE TABLE IF NOT EXISTS data_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  notebook_link VARCHAR(500),
  dashboard_link VARCHAR(500),
  image_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Table Contact Info (Informations de contact)
CREATE TABLE IF NOT EXISTS contact_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL,
  linkedin_link VARCHAR(500),
  github_link VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================================
-- Politiques RLS (Row Level Security)
-- ============================================================================

-- Activer RLS sur toutes les tables
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;

-- Politiques de lecture publique (tout le monde peut lire)
CREATE POLICY "Allow public read" ON profile FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON about FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON skills FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON data_projects FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON contact_info FOR SELECT USING (true);

-- Politiques d'écriture (authentifiés uniquement)
CREATE POLICY "Allow authenticated write" ON profile FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON profile FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON profile FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated write" ON about FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON about FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON about FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated write" ON skills FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON skills FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON skills FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated write" ON projects FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON projects FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON projects FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated write" ON data_projects FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON data_projects FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON data_projects FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated write" ON contact_info FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON contact_info FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON contact_info FOR DELETE USING (auth.role() = 'authenticated');

-- ============================================================================
-- Données d'exemple (optionnel)
-- ============================================================================

-- Insérer un profil d'exemple
INSERT INTO profile (name, title, intro, github_link, linkedin_link, cv_link)
VALUES (
  'Jean Dupont',
  'Data Analyst & Developer',
  'Passionné par l''analyse de données et le développement web. Spécialisé en Python, React et data science.',
  'https://github.com/jeandupont',
  'https://linkedin.com/in/jeandupont',
  'https://example.com/cv.pdf'
);

-- Insérer une description "À propos"
INSERT INTO about (content)
VALUES (
  'Je suis un data analyst et développeur passionné avec plus de 5 ans d''expérience dans l''analyse de données et le développement web. J''aime transformer des données complexes en insights actionnables et créer des applications web modernes et intuitives.'
);

-- Insérer des compétences d'exemple
INSERT INTO skills (category, skill) VALUES
('developpement', 'Next.js'),
('developpement', 'React'),
('developpement', 'TypeScript'),
('developpement', 'Python'),
('developpement', 'Laravel'),
('analyse_donnees', 'Python'),
('analyse_donnees', 'Pandas'),
('analyse_donnees', 'SQL'),
('analyse_donnees', 'Tableau'),
('outils', 'Git'),
('outils', 'Docker'),
('outils', 'PostgreSQL');

-- Insérer un projet d'exemple
INSERT INTO projects (title, description, tech, github_link, demo_link)
VALUES (
  'Dashboard Ventes',
  'Analyse complète des ventes avec visualisations interactives et rapports en temps réel.',
  'Python, React, PostgreSQL',
  'https://github.com/jeandupont/dashboard-ventes',
  'https://dashboard-ventes.example.com'
);

-- Insérer une analyse d'exemple
INSERT INTO data_projects (title, description, notebook_link, dashboard_link)
VALUES (
  'Analyse COVID-19',
  'Analyse mondiale des données COVID-19 avec prédictions et tendances.',
  'https://notebook.example.com/covid-analysis',
  'https://dashboard.example.com/covid'
);

-- Insérer les informations de contact
INSERT INTO contact_info (email, linkedin_link, github_link)
VALUES (
  'contact@jeandupont.com',
  'https://linkedin.com/in/jeandupont',
  'https://github.com/jeandupont'
);

-- ============================================================================
-- Fin du script
-- ============================================================================
