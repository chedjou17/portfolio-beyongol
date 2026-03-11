import { useEffect, useState, useRef } from 'react';
import { experienceEducationService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Upload, Edit2 } from 'lucide-react';
import type { ExperienceEducation } from '@/lib/supabase';

export default function AdminExperienceEducation() {
  const [items, setItems] = useState<ExperienceEducation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    type: 'experience' as 'experience' | 'education',
    title: '',
    organization: '',
    description: '',
    start_date: '',
    end_date: '',
    is_current: false,
    image_url: '',
  });

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const data = await experienceEducationService.getExperiences();
      setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert('Image trop lourde (max 2MB)');
      return;
    }

    setUploading(true);
    try {
      const imageUrl = await experienceEducationService.uploadExperienceImage(file);
      if (imageUrl) {
        setFormData((prev) => ({ ...prev, image_url: imageUrl }));
        setImagePreview(imageUrl);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Erreur lors du téléchargement');
    } finally {
      setUploading(false);
    }
  };

const handleSave = async () => {
  if (!formData.title.trim() || !formData.organization.trim() || !formData.start_date) {
    alert('Veuillez remplir les champs requis');
    return;
  }

  setSaving(true);

  try {
    if (editingId) {
      await experienceEducationService.updateExperience(editingId, {
  ...formData,
  end_date: formData.end_date || null,
});
      alert('Mise à jour réussie');
      setEditingId(null);
    } else {
      await experienceEducationService.addExperience({
  ...formData,
  end_date: formData.end_date || null,
  order_index: items.length,
});
     
      alert('Ajout réussi');
    }

    setFormData({
      type: 'experience',
      title: '',
      organization: '',
      description: '',
      start_date: '',
      end_date: '',
      is_current: false,
      image_url: '',
    });

    setImagePreview(null);
    setShowForm(false);

    await fetchItems();

  } catch (error) {
    console.error('Error saving:', error);
    alert('Erreur lors de la sauvegarde');
  } finally {
    setSaving(false);
  }
};
  const handleEdit = (item: ExperienceEducation) => {
    setFormData({
      type: item.type,
      title: item.title,
      organization: item.organization,
      description: item.description || '',
      start_date: item.start_date,
      end_date: item.end_date || '',
      is_current: item.is_current,
      image_url: item.image_url || '',
    });
    setImagePreview(item.image_url || null);
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr ?')) return;
    try {
      await experienceEducationService.deleteExperience(id);
      await fetchItems();
    } catch (error) {
      console.error('Error deleting:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      type: 'experience',
      title: '',
      organization: '',
      description: '',
      start_date: '',
      end_date: '',
      is_current: false,
      image_url: '',
    });
    setImagePreview(null);
  };

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Expérience & Formation</h2>
        <Button onClick={() => (showForm ? handleCancel() : setShowForm(true))} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {showForm ? 'Annuler' : 'Ajouter'}
        </Button>
      </div>

      {showForm && (
        <div className="border border-border rounded-lg p-6 space-y-4 bg-muted/30">
          <h3 className="font-semibold">{editingId ? 'Modifier' : 'Nouveau'}</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as 'experience' | 'education' })}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="experience">Expérience</option>
                <option value="education">Formation</option>
              </select>
            </div>

            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Titre du poste/diplôme *"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              value={formData.organization}
              onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              placeholder="Entreprise/École *"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description"
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Date de début *</label>
                <input
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Date de fin</label>
                <input
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  disabled={formData.is_current}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                />
              </div>
            </div>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_current}
                onChange={(e) => setFormData({ ...formData, is_current: e.target.checked })}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm">Actuellement en poste/études</span>
            </label>

            <div>
              <label className="block text-sm font-medium mb-2">Image</label>
              <div className="flex items-center gap-4">
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-24 w-24 rounded-lg object-cover border border-border"
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="flex items-center gap-2"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-4 w-4" />
                  {uploading ? 'Téléchargement...' : 'Choisir une image'}
                </Button>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                {saving ? 'Enregistrement...' : editingId ? 'Mettre à jour' : 'Ajouter'}
              </Button>
              <Button variant="outline" onClick={handleCancel} className="flex-1">
                Annuler
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                  {item.type === 'experience' ? 'Expérience' : 'Formation'}
                </span>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground">{item.organization}</p>
              {item.is_current && <p className="text-xs text-green-600 dark:text-green-400">En cours</p>}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="p-2 hover:bg-blue-500/10 rounded-lg text-blue-600 transition-colors"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 hover:bg-red-500/10 rounded-lg text-red-600 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        {items.length === 0 && <p className="text-center text-muted-foreground py-8">Aucun élément</p>}
      </div>
    </div>
  );
}
