-- ============================================================================
-- Portfolio Dynamique - Schéma Supabase Complet
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- Tables principales
-- ============================================================================

-- Table Profile
CREATE TABLE IF NOT EXISTS profile (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  title TEXT,
  intro TEXT,
  photo_url TEXT,
  github_link TEXT,
  linkedin_link TEXT,
  cv_link TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table About
CREATE TABLE IF NOT EXISTS about (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table Skills
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category TEXT NOT NULL,
  skill TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table Projects (UPDATED - with download_link instead of github_link and demo_link)
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  tech TEXT,
  image_url TEXT,
  download_link TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table Data Projects
CREATE TABLE IF NOT EXISTS data_projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  notebook_link TEXT,
  dashboard_link TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table Contact Info
CREATE TABLE IF NOT EXISTS contact_info (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT NOT NULL,
  linkedin_link TEXT,
  github_link TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Table Visits (NEW - for tracking portfolio visits)
CREATE TABLE IF NOT EXISTS visits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Table Contact Messages (NEW - for contact form submissions)
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- Public Read Policies
-- ============================================================================

CREATE POLICY "Allow public read" ON profile FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON about FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON skills FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON projects FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON data_projects FOR SELECT USING (true);
CREATE POLICY "Allow public read" ON contact_info FOR SELECT USING (true);

-- ============================================================================
-- Authenticated Write Policies
-- ============================================================================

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
-- Visits Policies
-- ============================================================================

-- Allow anyone to insert visits (track visits)
CREATE POLICY "Allow public insert visits" ON visits FOR INSERT WITH CHECK (true);

-- Only authenticated users can view visit stats
CREATE POLICY "Allow authenticated read visits" ON visits FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================================
-- Contact Messages Policies
-- ============================================================================

-- Allow anyone to submit contact messages
CREATE POLICY "Allow public insert messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- Only authenticated users can view messages
CREATE POLICY "Allow authenticated read messages" ON contact_messages FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================================
-- Sample Data
-- ============================================================================

-- Insert sample profile
INSERT INTO profile (name, title, intro, github_link, linkedin_link, cv_link)
VALUES (
  'Jean Dupont',
  'Data Analyst & Developer',
  'Passionné par l''analyse de données et le développement web.',
  'https://github.com/jeandupont',
  'https://linkedin.com/in/jeandupont',
  'https://example.com/cv.pdf'
) ON CONFLICT DO NOTHING;

-- Insert sample about
INSERT INTO about (content)
VALUES (
  'Je suis un data analyst et développeur passionné avec plus de 5 ans d''expérience.'
) ON CONFLICT DO NOTHING;

-- Insert sample skills
INSERT INTO skills (category, skill) VALUES
('developpement', 'Next.js'),
('developpement', 'React'),
('developpement', 'TypeScript'),
('developpement', 'Python'),
('analyse_donnees', 'Python'),
('analyse_donnees', 'Pandas'),
('analyse_donnees', 'SQL'),
('outils', 'Git'),
('outils', 'Docker') ON CONFLICT DO NOTHING;

-- Insert sample contact info
INSERT INTO contact_info (email, linkedin_link, github_link)
VALUES (
  'contact@jeandupont.com',
  'https://linkedin.com/in/jeandupont',
  'https://github.com/jeandupont'
) ON CONFLICT DO NOTHING;
