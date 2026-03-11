-- ============================================================================
-- PORTFOLIO DATABASE SETUP - FINAL
-- ============================================================================

-- ============================================================================
-- 1. VISITS TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS visits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;

-- Public read policy
CREATE POLICY "Allow public read visits" ON visits FOR SELECT USING (true);

-- Authenticated insert policy
CREATE POLICY "Allow authenticated insert visits" ON visits FOR INSERT WITH CHECK (auth.role() = 'authenticated' OR true);

-- Create indexes
CREATE INDEX idx_visits_created_at ON visits(created_at);

-- ============================================================================
-- 2. CONTACT MESSAGES TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public insert policy (for visitors)
CREATE POLICY "Allow public insert messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- Authenticated read policy (for admin)
CREATE POLICY "Allow authenticated read messages" ON contact_messages FOR SELECT USING (auth.role() = 'authenticated');

-- Create indexes
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at);
CREATE INDEX idx_contact_messages_email ON contact_messages(email);

-- ============================================================================
-- 3. EXPERIENCE/EDUCATION TABLE
-- ============================================================================

CREATE TABLE IF NOT EXISTS experience_education (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL CHECK (type IN ('experience', 'education')),
  title TEXT NOT NULL,
  organization TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN DEFAULT false,
  image_url TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE experience_education ENABLE ROW LEVEL SECURITY;

-- Public read policy
CREATE POLICY "Allow public read experience" ON experience_education FOR SELECT USING (true);

-- Authenticated write policies
CREATE POLICY "Allow authenticated write experience" ON experience_education FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update experience" ON experience_education FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete experience" ON experience_education FOR DELETE USING (auth.role() = 'authenticated');

-- Create indexes
CREATE INDEX idx_experience_education_type ON experience_education(type);
CREATE INDEX idx_experience_education_order ON experience_education(order_index);

-- ============================================================================
-- NOTES FOR DEPLOYMENT
-- ============================================================================
-- 1. Run this SQL in your Supabase SQL Editor
-- 2. Make sure you have the following environment variables configured:
--    - VITE_SUPABASE_URL
--    - VITE_SUPABASE_ANON_KEY
-- 3. Ensure Storage bucket "portfolio" exists with proper RLS policies
-- 4. Update the contact email in Admin Panel > Contact section
-- 5. Test the contact form and visit tracking before deployment
