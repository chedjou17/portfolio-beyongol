import { supabase, Profile, About, Skill, Project, DataProject, ContactInfo, Visit, ContactMessage } from './supabase';
// ============================================================================
// Experience & Education Services
// ============================================================================

export const experienceEducationService = {

  async getExperiences() {
    try {
      const { data, error } = await supabase
        .from('experience_education')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching experiences:', error);
      }

      return data || [];
    } catch (error) {
      console.error('Error fetching experiences:', error);
      return [];
    }
  },

  async addExperience(experience: any) {
    try {
      const { data, error } = await supabase
        .from('experience_education')
        .insert([experience])
        .select()
        .single();

      if (error) {
        console.error('Error adding experience:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Error adding experience:', error);
      return null;
    }
  },

  async updateExperience(id: string, experience: any) {
    try {
      const { data, error } = await supabase
        .from('experience_education')
        .update(experience)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        console.error('Error updating experience:', error);
        return null;
      }

      return data;
    } catch (error) {
      console.error('Error updating experience:', error);
      return null;
    }
  },
async uploadExperienceImage(file: File): Promise<string | null> {
  const fileName = `experience-${Date.now()}.${file.name.split('.').pop()}`;

  const { error } = await supabase.storage
    .from('portfolio')
    .upload(`experiences/${fileName}`, file);

  if (error) {
    console.error('Error uploading experience image:', error);
    return null;
  }

  const { data } = supabase.storage
    .from('portfolio')
    .getPublicUrl(`experiences/${fileName}`);

  return data.publicUrl;
},
  async deleteExperience(id: string) {
    try {
      const { error } = await supabase
        .from('experience_education')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting experience:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error deleting experience:', error);
      return false;
    }
  }

};
// ============================================================================
// Visits Services (NEW)
// ============================================================================

export const visitsService = {
  async trackVisit() {
    try {
      const userAgent = navigator.userAgent;
      await supabase
  .from('visits')
  .insert([{ user_agent: userAgent }])
  .select();
    } catch (error) {
      console.error('Visit tracking failed:', error);
    }
  },

  async getVisitStats() {
    try {
      // Get total visits
      const { count: total } = await supabase
        .from('visits')
        .select('*', { count: 'exact', head: true });

      // Get today's visits
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      const { count: daily } = await supabase
        .from('visits')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', startOfDay.toISOString());

      return { total: total || 0, daily: daily || 0 };
    } catch (error) {
      console.error('Error fetching visit stats:', error);
      return { total: 0, daily: 0 };
    }
  },
};

// ============================================================================
// Contact Messages Services (NEW)
// ============================================================================

export const contactMessagesService = {
  async submitMessage(message: Omit<ContactMessage, 'id' | 'created_at'>): Promise<ContactMessage | null> {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([message])
        .select()
        .single();
      if (error) {
        console.error('Error submitting message:', error);
        return null;
      }
      return data;
    } catch (error) {
      console.error('Error submitting message:', error);
      return null;
    }
  },

  async getMessages(): Promise<ContactMessage[]> {
    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching messages:', error);
      }
      return data || [];
    } catch (error) {
      console.error('Error fetching messages:', error);
      return [];
    }
  },
};

// ============================================================================
// Profile Services
// ============================================================================

export const profileService = {
  async getProfile(): Promise<Profile | null> {
    try {
      const { data, error } = await supabase
        .from('profile')
        .select('*')
        .single();
      if (error) {
        if (error.code === 'PGRST116') {
          return null;
        }
        console.error('Error fetching profile:', error.message);
      }
      return data || null;
    } catch (err) {
      console.error('Error fetching profile:', err);
      return null;
    }
  },

  async updateProfile(profile: Partial<Profile>): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profile')
      .update(profile)
      .eq('id', profile.id)
      .select()
      .single();
    if (error) console.error('Error updating profile:', error);
    return data || null;
  },

 async uploadProfilePhoto(file: File): Promise<string | null> {

  const fileExt = file.name.split('.').pop();
  const fileName = `profile-${Date.now()}.${fileExt}`;
  const filePath = `profile/${fileName}`;

  const { data, error } = await supabase.storage
    .from('portfolio')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: true
    });

  if (error) {
    console.error('❌ Upload error:', error);
    return null;
  }

  console.log("✅ Upload success:", data);

  const { data: publicUrlData } = supabase.storage
    .from('portfolio')
    .getPublicUrl(filePath);

  console.log("🌍 Public URL:", publicUrlData.publicUrl);

  return publicUrlData.publicUrl;
}
};

// ============================================================================
// About Services
// ============================================================================

export const aboutService = {
  async getAbout(): Promise<About | null> {
    try {
      const { data, error } = await supabase
        .from('about')
        .select('*')
        .single();
      if (error) {
        if (error.code === 'PGRST116') {
          return null;
        }
        console.error('Error fetching about:', error.message);
      }
      return data || null;
    } catch (err) {
      console.error('Error fetching about:', err);
      return null;
    }
  },

  async updateAbout(content: string): Promise<About | null> {

  const { data: existing, error: fetchError } = await supabase
    .from('about')
    .select('id')
    .limit(1)
    .maybeSingle();

  if (fetchError) {
    console.error("Fetch about error:", fetchError);
    return null;
  }

  if (existing) {

    const { data, error } = await supabase
      .from('about')
      .update({ content })
      .eq('id', existing.id)
      .select()
      .single();

    if (error) {
      console.error("Update about error:", error);
      return null;
    }

    return data;

  } else {

    const { data, error } = await supabase
      .from('about')
      .insert([{ content }])
      .select()
      .single();

    if (error) {
      console.error("Insert about error:", error);
      return null;
    }

    return data;
  }
}
};

// ============================================================================
// Skills Services
// ============================================================================

export const skillsService = {
  async getSkills(): Promise<Skill[]> {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .order('category', { ascending: true });
      if (error) {
        console.error('Error fetching skills:', error.message);
      }
      return data || [];
    } catch (err) {
      console.error('Error fetching skills:', err);
      return [];
    }
  },

  async addSkill(category: string, skill: string): Promise<Skill | null> {
    const { data, error } = await supabase
      .from('skills')
      .insert([{ category, skill }])
      .select()
      .single();
    if (error) console.error('Error adding skill:', error);
    return data || null;
  },

  async deleteSkill(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('skills')
      .delete()
      .eq('id', id);
    if (error) console.error('Error deleting skill:', error);
    return !error;
  },

  async updateSkill(id: string, category: string, skill: string): Promise<Skill | null> {
    const { data, error } = await supabase
      .from('skills')
      .update({ category, skill })
      .eq('id', id)
      .select()
      .single();
    if (error) console.error('Error updating skill:', error);
    return data || null;
  },
};

// ============================================================================
// Projects Services (UPDATED)
// ============================================================================

export const projectsService = {
  async getProjects(): Promise<Project[]> {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching projects:', error.message);
      }
      return data || [];
    } catch (err) {
      console.error('Error fetching projects:', err);
      return [];
    }
  },

  async addProject(project: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .insert([project])
      .select()
      .single();
    if (error) console.error('Error adding project:', error);
    return data || null;
  },

  async updateProject(id: string, project: Partial<Project>): Promise<Project | null> {
    const { data, error } = await supabase
      .from('projects')
      .update(project)
      .eq('id', id)
      .select()
      .single();
    if (error) console.error('Error updating project:', error);
    return data || null;
  },

  async deleteProject(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);
    if (error) console.error('Error deleting project:', error);
    return !error;
  },

  async uploadProjectImage(file: File): Promise<string | null> {
    const fileName = `project-${Date.now()}.${file.name.split('.').pop()}`;
    const { error } = await supabase.storage
      .from('portfolio')
      .upload(`projects/${fileName}`, file);

    if (error) {
      console.error('Error uploading project image:', error);
      return null;
    }

    const { data: publicUrl } = supabase.storage
      .from('portfolio')
      .getPublicUrl(`projects/${fileName}`);

    return publicUrl.publicUrl;
  },
};

// ============================================================================
// Data Projects Services
// ============================================================================

export const dataProjectsService = {
  async getDataProjects(): Promise<DataProject[]> {
    try {
      const { data, error } = await supabase
        .from('data_projects')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching data projects:', error.message);
      }
      return data || [];
    } catch (err) {
      console.error('Error fetching data projects:', err);
      return [];
    }
  },

  async addDataProject(project: Omit<DataProject, 'id' | 'created_at' | 'updated_at'>): Promise<DataProject | null> {
    const { data, error } = await supabase
      .from('data_projects')
      .insert([project])
      .select()
      .single();
    if (error) console.error('Error adding data project:', error);
    return data || null;
  },

  async updateDataProject(id: string, project: Partial<DataProject>): Promise<DataProject | null> {
    const { data, error } = await supabase
      .from('data_projects')
      .update(project)
      .eq('id', id)
      .select()
      .single();
    if (error) console.error('Error updating data project:', error);
    return data || null;
  },

  async deleteDataProject(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('data_projects')
      .delete()
      .eq('id', id);
    if (error) console.error('Error deleting data project:', error);
    return !error;
  },

  async uploadDataProjectImage(file: File): Promise<string | null> {
    const fileName = `data-project-${Date.now()}.${file.name.split('.').pop()}`;
    const { error } = await supabase.storage
      .from('portfolio')
      .upload(`data-projects/${fileName}`, file);

    if (error) {
      console.error('Error uploading data project image:', error);
      return null;
    }

    const { data: publicUrl } = supabase.storage
      .from('portfolio')
      .getPublicUrl(`data-projects/${fileName}`);

    return publicUrl.publicUrl;
  },
};

// ============================================================================
// Contact Info Services
// ============================================================================

export const contactService = {
  async getContactInfo(): Promise<ContactInfo | null> {
    try {
      const { data, error } = await supabase
        .from('contact_info')
        .select('*')
        .single();
      if (error) {
        if (error.code === 'PGRST116') {
          return null;
        }
        console.error('Error fetching contact info:', error.message);
      }
      return data || null;
    } catch (err) {
      console.error('Error fetching contact info:', err);
      return null;
    }
  },

  async updateContactInfo(contact: Partial<ContactInfo>): Promise<ContactInfo | null> {
    const { data: existing } = await supabase
      .from('contact_info')
      .select('id')
      .single();

    if (existing) {
      const { data, error } = await supabase
        .from('contact_info')
        .update(contact)
        .eq('id', existing.id)
        .select()
        .single();
      if (error) console.error('Error updating contact info:', error);
      return data || null;
    } else {
      const { data, error } = await supabase
        .from('contact_info')
        .insert([contact])
        .select()
        .single();
      if (error) console.error('Error creating contact info:', error);
      return data || null;
    }
  },
};
