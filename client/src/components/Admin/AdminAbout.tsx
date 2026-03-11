import { useEffect, useState } from 'react';
import { aboutService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import type { About } from '@/lib/supabase';

export default function AdminAbout() {
  const [about, setAbout] = useState<About | null>(null);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await aboutService.getAbout();
        if (data) {
          setAbout(data);
          setContent(data.content);
        }
      } catch (error) {
        console.error('Error fetching about:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await aboutService.updateAbout(content);

if (updated) {
  setAbout(updated);
  alert('À propos mis à jour avec succès !');
}
      alert('À propos mis à jour avec succès !');
    } catch (error) {
      console.error('Error saving about:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-bold">Gestion - À propos de moi</h2>

      <div className="space-y-4">
        <label className="block text-sm font-medium">Contenu</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows={10}
          placeholder="Écrivez votre description..."
        />
        <p className="text-xs text-muted-foreground">
          Vous pouvez utiliser plusieurs paragraphes. Chaque ligne sera conservée.
        </p>
      </div>

      <Button onClick={handleSave} disabled={saving} className="w-full">
        {saving ? 'Sauvegarde en cours...' : 'Sauvegarder'}
      </Button>
    </div>
  );
}
