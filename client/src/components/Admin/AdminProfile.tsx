import { useEffect, useState, useRef } from 'react';
import { profileService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import type { Profile } from '@/lib/supabase';

export default function AdminProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    intro: '',
    github_link: '',
    linkedin_link: '',
    cv_link: '',
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await profileService.getProfile();

        if (data) {
          setProfile(data);
          setFormData({
            name: data.name,
            title: data.title,
            intro: data.intro,
            github_link: data.github_link || '',
            linkedin_link: data.linkedin_link || '',
            cv_link: data.cv_link || '',
          });
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async () => {
    if (!profile) return;

    setSaving(true);

    try {
      await profileService.updateProfile({
        id: profile.id,
        ...formData,
      });

      alert('Profil mis à jour avec succès !');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file || !profile) return;

    try {
      console.log("Image sélectionnée :", file);

      // preview locale
      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);

      const photoUrl = await profileService.uploadProfilePhoto(file);

      console.log("URL image Supabase :", photoUrl);

      if (photoUrl) {
        await profileService.updateProfile({
          id: profile.id,
          photo_url: photoUrl,
        });

        setProfile({ ...profile, photo_url: photoUrl });

        alert('Photo mise à jour avec succès !');
      }

    } catch (error) {
      console.error('Error uploading photo:', error);
      alert('Erreur lors du téléchargement');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-2xl space-y-6">

      <h2 className="text-2xl font-bold">Gestion du Profil</h2>

      {/* PHOTO */}
      <div className="space-y-4">

        <h3 className="font-semibold">Photo de profil</h3>

        <div className="flex items-center gap-6">

          <div className="w-32 h-32 rounded-lg overflow-hidden border border-border">

            {preview ? (

              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover"
              />

            ) : profile?.photo_url ? (

              <img
                src={profile.photo_url}
                alt="Profile"
                className="w-full h-full object-cover"
              />

            ) : (

              <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">

                <span className="text-white text-4xl font-bold">
                  {formData.name?.charAt(0) || 'P'}
                </span>

              </div>

            )}

          </div>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            className="hidden"
          />

          <Button
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2"
          >

            <Upload className="h-4 w-4" />
            Télécharger une photo

          </Button>

        </div>

      </div>

      {/* FORM */}

      <div className="space-y-4">

        <div>
          <label className="block text-sm font-medium mb-2">Nom</label>

          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border border-border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Titre</label>

          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border border-border"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Introduction</label>

          <textarea
            value={formData.intro}
            onChange={(e) =>
              setFormData({ ...formData, intro: e.target.value })
            }
            className="w-full px-4 py-2 rounded-lg border border-border resize-none"
            rows={4}
          />
        </div>
<div className="space-y-4">

  <div>
    <label className="block text-sm font-medium mb-2">Lien GitHub</label>
    <input
      type="url"
      value={formData.github_link}
      onChange={(e) =>
        setFormData({ ...formData, github_link: e.target.value })
      }
      className="w-full px-4 py-2 rounded-lg border border-border"
      placeholder="https://github.com/..."
    />
  </div>

  <div>
    <label className="block text-sm font-medium mb-2">Lien LinkedIn</label>
    <input
      type="url"
      value={formData.linkedin_link}
      onChange={(e) =>
        setFormData({ ...formData, linkedin_link: e.target.value })
      }
      className="w-full px-4 py-2 rounded-lg border border-border"
      placeholder="https://linkedin.com/in/..."
    />
  </div>

  <div>
    <label className="block text-sm font-medium mb-2">Lien CV</label>
    <input
      type="url"
      value={formData.cv_link}
      onChange={(e) =>
        setFormData({ ...formData, cv_link: e.target.value })
      }
      className="w-full px-4 py-2 rounded-lg border border-border"
      placeholder="https://..."
    />
  </div>

</div>
      </div>

      <Button onClick={handleSave} disabled={saving} className="w-full">

        {saving ? 'Sauvegarde en cours...' : 'Sauvegarder'}

      </Button>

    </div>
  );
}