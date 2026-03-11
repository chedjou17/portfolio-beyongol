-- ============================================================================
-- Table Experience/Formation
-- ============================================================================

-- Create experience_education table
CREATE TABLE IF NOT EXISTS experience_education (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL CHECK (type IN ('experience', 'education')), -- 'experience' or 'education'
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
CREATE POLICY "Allow public read" ON experience_education FOR SELECT USING (true);

-- Authenticated write policies
CREATE POLICY "Allow authenticated write" ON experience_education FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated update" ON experience_education FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated delete" ON experience_education FOR DELETE USING (auth.role() = 'authenticated');

-- Add indexes for better query performance
CREATE INDEX idx_experience_education_type ON experience_education(type);
CREATE INDEX idx_experience_education_order ON experience_education(order_index);
