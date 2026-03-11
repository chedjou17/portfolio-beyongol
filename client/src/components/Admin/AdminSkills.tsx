import { useEffect, useState } from 'react';
import { skillsService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import { Trash2, Plus } from 'lucide-react';
import type { Skill } from '@/lib/supabase';

export default function AdminSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [newSkill, setNewSkill] = useState({ category: 'developpement', skill: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const data = await skillsService.getSkills();
      setSkills(data);
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSkill = async () => {
    if (!newSkill.skill.trim()) {
      alert('Veuillez entrer une compétence');
      return;
    }
    setSaving(true);
    try {
      const added = await skillsService.addSkill(newSkill.category, newSkill.skill);
      if (added) {
        setNewSkill({ category: 'developpement', skill: '' });
        await fetchSkills();
      }
    } catch (error) {
      console.error('Error adding skill:', error);
      alert('Erreur lors de l\'ajout');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette compétence ?')) return;
    try {
      await skillsService.deleteSkill(id);
      await fetchSkills();
    } catch (error) {
      console.error('Error deleting skill:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const categories = [
    { id: 'developpement', label: 'Développement' },
    { id: 'analyse_donnees', label: 'Analyse de Données' },
    { id: 'outils', label: 'Outils' },
  ];

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h2 className="text-2xl font-bold">Gestion des Compétences</h2>

      {/* Add Skill Form */}
      <div className="border border-border rounded-lg p-6 space-y-4 bg-muted/30">
        <h3 className="font-semibold">Ajouter une compétence</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={newSkill.category}
            onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
            className="px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={newSkill.skill}
            onChange={(e) => setNewSkill({ ...newSkill, skill: e.target.value })}
            placeholder="Nom de la compétence"
            className="px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Button
            onClick={handleAddSkill}
            disabled={saving}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Ajouter
          </Button>
        </div>
      </div>

      {/* Skills List */}
      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category.id}>
            <h3 className="font-semibold mb-3">{category.label}</h3>
            <div className="space-y-2">
              {groupedSkills[category.id]?.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                >
                  <span>{skill.skill}</span>
                  <button
                    onClick={() => handleDeleteSkill(skill.id)}
                    className="p-2 hover:bg-red-500/10 rounded-lg text-red-600 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {!groupedSkills[category.id]?.length && (
                <p className="text-sm text-muted-foreground py-2">Aucune compétence</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
