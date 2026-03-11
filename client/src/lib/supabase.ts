import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase credentials are not configured. Please check your environment variables.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour les tables Supabase
export interface Profile {
  id: string;
  name: string;
  title: string;
  intro: string;
  photo_url?: string;
  github_link?: string;
  linkedin_link?: string;
  cv_link?: string;
  created_at: string;
  updated_at: string;
}

export interface About {
  id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  category: string;
  skill: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string;
  image_url?: string;
  download_link?: string;
  created_at: string;
  updated_at: string;
}

export interface DataProject {
  id: string;
  title: string;
  description: string;
  notebook_link?: string;
  dashboard_link?: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface ContactInfo {
  id: string;
  email: string;
  linkedin_link?: string;
  github_link?: string;
  created_at: string;
  updated_at: string;
}

export interface Visit {
  id: string;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  created_at: string;
}

export interface ExperienceEducation {
  id: string;
  type: 'experience' | 'education';
  title: string;
  organization: string;
  description?: string;
  start_date: string;
  end_date?: string;
  is_current: boolean;
  image_url?: string;
  order_index: number;
  created_at: string;
  updated_at: string;
}
