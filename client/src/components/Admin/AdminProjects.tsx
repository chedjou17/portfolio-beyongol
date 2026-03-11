import { useEffect, useRef, useState } from 'react';
import { projectsService } from '@/lib/supabase-services-enhanced';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Upload, Link2, Download } from 'lucide-react';
import { toast } from 'sonner';
import type { Project } from '@/lib/supabase';

export default function AdminProjectsEnhanced() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    tech: '',
    image_url: '',
    download_link: '',
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
const fileInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await projectsService.getProjects();
      setProjects(data);
    } catch (error) {
      console.error('Error fetching projects:', error);
      toast.error('Erreur lors du chargement des projets');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Veuillez sélectionner une image');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('L\'image ne doit pas dépasser 5MB');
      return;
    }

    setUploading(true);
    try {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      // Upload to Supabase
      const imageUrl = await projectsService.uploadProjectImage(file);
      if (imageUrl) {
        setNewProject((prev) => ({
  ...prev,
  image_url: imageUrl,
}));
        toast.success('Image téléchargée avec succès');
      } else {
        toast.error('Erreur lors du téléchargement');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Erreur lors du téléchargement');
    } finally {
      setUploading(false);
    }
  };

  const handleAddProject = async () => {
    if (!newProject.title.trim() || !newProject.description.trim()) {
      toast.error('Veuillez remplir le titre et la description');
      return;
    }

    if (!newProject.download_link.trim()) {
      toast.error('Veuillez ajouter un lien de téléchargement (Drive/Mega)');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await projectsService.updateProject(editingId, newProject);
        toast.success('Projet mis à jour');
        setEditingId(null);
      } else {
       await projectsService.addProject({
  ...newProject
});        toast.success('Projet ajouté');
      }

      setNewProject({
        title: '',
        description: '',
        tech: '',
        image_url: '',
        download_link: '',
      });
      setImagePreview(null);
      setShowForm(false);
      await fetchProjects();
    } catch (error) {
      console.error('Error adding project:', error);
      toast.error('Erreur lors de l\'ajout');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) return;
    try {
      await projectsService.deleteProject(id);
      await fetchProjects();
      toast.success('Projet supprimé');
    } catch (error) {
      console.error('Error deleting project:', error);
      toast.error('Erreur lors de la suppression');
    }
  };

  const handleEditProject = (project: Project) => {
    setNewProject({
      title: project.title,
      description: project.description,
      tech: project.tech,
      image_url: project.image_url || '',
      download_link: project.download_link || '',
    });
    setImagePreview(project.image_url || null);
    setEditingId(project.id);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setNewProject({
      title: '',
      description: '',
      tech: '',
      image_url: '',
      download_link: '',
    });
    setImagePreview(null);
  };

  if (loading) {
    return <div className="text-center py-12">Chargement des projets...</div>;
  }

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gestion des Projets</h2>
        <Button
          onClick={() => (showForm ? handleCancel() : setShowForm(true))}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          {showForm ? 'Annuler' : 'Ajouter un projet'}
        </Button>
      </div>

      {showForm && (
        <div className="border border-border rounded-lg p-6 space-y-4 bg-muted/30">
          <h3 className="font-semibold text-lg">{editingId ? 'Modifier le projet' : 'Nouveau projet'}</h3>

          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Titre du projet *</label>
              <input
                type="text"
                value={newProject.title}
                onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                placeholder="Ex: Dashboard Analytics"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description *</label>
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                placeholder="Description détaillée du projet"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={4}
              />
            </div>

            {/* Technologies */}
            <div>
              <label className="block text-sm font-medium mb-2">Technologies</label>
              <input
                type="text"
                value={newProject.tech}
                onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
                placeholder="Ex: React, TypeScript, Tailwind CSS"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

           
            {/* Image Upload */}
<div>
  <label className="block text-sm font-medium mb-2">Image du projet</label>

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
      {uploading ? "Téléchargement..." : "Choisir une image"}
    </Button>

  </div>
</div>

            {/* Download Link */}
            <div>
              <label className="block text-sm font-medium mb-2">Lien de téléchargement (Drive/Mega) *</label>
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-muted-foreground" />
                <input
                  type="url"
                  value={newProject.download_link}
                  onChange={(e) => setNewProject({ ...newProject, download_link: e.target.value })}
                  placeholder="https://drive.google.com/... ou https://mega.nz/..."
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-4">
              <Button
                onClick={handleAddProject}
                disabled={saving}
                className="flex-1"
              >
                {saving ? 'Enregistrement...' : editingId ? 'Mettre à jour' : 'Ajouter'}
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                className="flex-1"
              >
                Annuler
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border border-border rounded-lg overflow-hidden bg-background hover:shadow-lg transition-shadow"
          >
            {/* Project Image */}
            {project.image_url && (
              <img
                src={project.image_url}
                alt={project.title}
                className="w-full h-40 object-cover"
              />
            )}

            {/* Project Info */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-lg">{project.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
              </div>

              {project.tech && (
                <div className="flex flex-wrap gap-1">
                  {project.tech.split(',').map((tech, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              )}

              {project.download_link && (
                <a
                  href={project.download_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Download className="h-4 w-4" />
                  Télécharger
                </a>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditProject(project)}
                  className="flex-1"
                >
                  Modifier
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteProject(project.id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !showForm && (
        <div className="text-center py-12 text-muted-foreground">
          Aucun projet. Cliquez sur "Ajouter un projet" pour commencer.
        </div>
      )}
    </div>
  );
}
