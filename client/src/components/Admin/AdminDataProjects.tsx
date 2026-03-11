import { useEffect, useState } from 'react';
import { dataProjectsService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Upload } from 'lucide-react';
import type { DataProject } from '@/lib/supabase';

export default function AdminDataProjects() {
  const [dataProjects, setDataProjects] = useState<DataProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    notebook_link: '',
    dashboard_link: '',
    image_url: '',
  });

  useEffect(() => {
    fetchDataProjects();
  }, []);

  const fetchDataProjects = async () => {
    try {
      const data = await dataProjectsService.getDataProjects();
      setDataProjects(data);
    } catch (error) {
      console.error('Error fetching data projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProject = async () => {
    if (!newProject.title.trim() || !newProject.description.trim()) {
      alert('Veuillez remplir le titre et la description');
      return;
    }
    setSaving(true);
    try {
      await dataProjectsService.addDataProject(newProject);
      setNewProject({
        title: '',
        description: '',
        notebook_link: '',
        dashboard_link: '',
        image_url: '',
      });
      setShowForm(false);
      await fetchDataProjects();
    } catch (error) {
      console.error('Error adding project:', error);
      alert('Erreur lors de l\'ajout');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette analyse ?')) return;
    try {
      await dataProjectsService.deleteDataProject(id);
      await fetchDataProjects();
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Erreur lors de la suppression');
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const imageUrl = await dataProjectsService.uploadDataProjectImage(file);
      if (imageUrl) {
        setNewProject({ ...newProject, image_url: imageUrl });
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Erreur lors du téléchargement');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gestion du Portfolio Data</h2>
        <Button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Ajouter une analyse
        </Button>
      </div>

      {showForm && (
        <div className="border border-border rounded-lg p-6 space-y-4 bg-muted/30">
          <h3 className="font-semibold">Nouvelle analyse</h3>
          <div className="space-y-4">
            <input
              type="text"
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              placeholder="Titre de l'analyse"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              placeholder="Description"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
            />
            <div className="flex items-center gap-2">
              {newProject.image_url && (
                <img src={newProject.image_url} alt="Preview" className="h-20 w-20 rounded-lg object-cover" />
              )}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button variant="outline" className="flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Image
                </Button>
              </label>
            </div>
            <input
              type="url"
              value={newProject.notebook_link}
              onChange={(e) => setNewProject({ ...newProject, notebook_link: e.target.value })}
              placeholder="Lien Notebook"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="url"
              value={newProject.dashboard_link}
              onChange={(e) => setNewProject({ ...newProject, dashboard_link: e.target.value })}
              placeholder="Lien Dashboard"
              className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <Button onClick={handleAddProject} disabled={saving} className="flex-1">
                {saving ? 'Ajout en cours...' : 'Ajouter'}
              </Button>
              <Button variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                Annuler
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {dataProjects.map((project) => (
          <div key={project.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
            <div className="flex-1">
              <h3 className="font-semibold">{project.title}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1">{project.description}</p>
            </div>
            <button
              onClick={() => handleDeleteProject(project.id)}
              className="p-2 hover:bg-red-500/10 rounded-lg text-red-600 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        {dataProjects.length === 0 && (
          <p className="text-center text-muted-foreground py-8">Aucune analyse</p>
        )}
      </div>
    </div>
  );
}
