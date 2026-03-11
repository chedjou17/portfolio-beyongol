import { useEffect, useState } from 'react';
import { useParams,  useLocation } from 'wouter';
import { projectsService } from '@/lib/supabase-services';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Share2, Check } from 'lucide-react';
import type { Project } from '@/lib/supabase';

export default function ProjectDetail() {
  const [project, setProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectsService.getProjects();
        setProjects(data);

        const current = data.find((p) => p.id === id);
        setProject(current || null);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [id]);

  const handleCopyLink = () => {
    const url = `${window.location.origin}/project/${project?.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
          <p className="mt-4 text-muted-foreground">Chargement du projet...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Projet non trouvé</h1>
          <Button onClick={() => navigate('/')}>Retour à l'accueil</Button>
        </div>
      </div>
    );
  }

  const relatedProjects = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button variant="ghost" onClick={() => navigate('/')} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Retour
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Project Details */}
          <div className="md:col-span-2 space-y-8">
            {/* Project Image */}
            {project.image_url && (
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img src={project.image_url} alt={project.title} className="w-full h-96 object-cover" />
              </div>
            )}

            {/* Project Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">{project.description}</p>
              </div>

              {/* Technologies */}
              {project.tech && (
                <div>
                  <h2 className="text-xl font-semibold mb-4">Technologies utilisées</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.split(',').map((tech, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                      >
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Download Section */}
              {project.download_link && (
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-8 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h2 className="text-xl font-semibold mb-4">Télécharger le projet</h2>
                  <p className="text-muted-foreground mb-6">
                    Accédez au code source et aux fichiers du projet via le lien ci-dessous.
                  </p>
                  <a
                    href={project.download_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
                  >
                    <Download className="h-5 w-5" />
                    Télécharger
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Share Button */}
            <div className="bg-muted/50 p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-4">Partager ce projet</h3>
              <Button
                onClick={handleCopyLink}
                className="w-full flex items-center justify-center gap-2"
                variant={copied ? 'default' : 'outline'}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copié !
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    Copier le lien
                  </>
                )}
              </Button>
            </div>

            {/* Project Stats */}
            <div className="bg-muted/50 p-6 rounded-lg border border-border">
              <h3 className="font-semibold mb-4">Détails du projet</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-muted-foreground">Créé le</p>
                  <p className="font-medium">
                    {new Date(project.created_at).toLocaleDateString('fr-FR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                {project.updated_at && (
                  <div>
                    <p className="text-muted-foreground">Mis à jour le</p>
                    <p className="font-medium">
                      {new Date(project.updated_at).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
              <div>
                <h3 className="font-semibold mb-4">Autres projets</h3>
                <div className="space-y-3">
                  {relatedProjects.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => navigate(`/project/${p.id}`)}
                      className="w-full text-left p-4 rounded-lg border border-border hover:bg-muted transition group"
                    >
                      {p.image_url && (
                        <img
                          src={p.image_url}
                          alt={p.title}
                          className="w-full h-24 object-cover rounded mb-3"
                        />
                      )}
                      <h4 className="font-semibold group-hover:text-blue-600 transition">{p.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
